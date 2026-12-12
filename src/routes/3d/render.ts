import { Mesh, PerspectiveCamera, Scene, WebGLRenderer } from 'three';
import { paint } from './model.ts';
import { harbour } from './harbour.ts';
import { desk } from './desk.ts';
import { coast } from './coast.ts';

export function renderScene(canvas: HTMLCanvasElement, view: 'harbour' | 'desk') {
	const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
	if (!context) return;
	const renderer = new WebGLRenderer({ canvas, context, alpha: true });
	const world = new Scene();
	world.rotation.x = Math.PI;
	const camera = new PerspectiveCamera((2 * Math.atan(0.4) * 180) / Math.PI, 1.25, 12, 8500);
	const outside = view === 'harbour';
	const material = paint(outside);
	const animateCoast = coast(world, material, outside);
	const train = outside ? harbour(world, material) : undefined;
	if (!outside) world.add(desk(material));
	const region = canvas.closest<HTMLElement>('.scene, .studio')!;
	const reduced = matchMedia('(prefers-reduced-motion: reduce)');
	const root = document.documentElement.classList;
	let frame = 0,
		previous = 0,
		travel = 8,
		active = true;
	let x = 0,
		y = 0,
		scroll = 0,
		targetX = 0,
		targetY = 0,
		targetScroll = 0;
	let night = Number(root.contains('night'));
	function draw(now: number) {
		frame = 0;
		if (context!.isContextLost()) return;
		const dt = Math.min((now - previous) / 1000, 0.08);
		previous = now;
		const still = reduced.matches;
		const ease = 1 - Math.exp(-dt * 8);
		x = still ? 0 : x + (targetX - x) * ease;
		y = still ? 0 : y + (targetY - y) * ease;
		scroll = still ? 0 : scroll + (targetScroll - scroll) * ease;
		const goal = Number(root.contains('night'));
		night = still || root.contains('starting') ? goal : night + (goal - night) * (1 - Math.exp(-dt * 4));
		material.uniforms.night.value = night;
		// Offset the frustum around the subject rather than rotating the page with the camera.
		const pivot = outside ? 1850 : 1010;
		const pan = x * (outside ? 104 : 94);
		const lift = y * 48 + scroll * (outside ? -100 : 52);
		camera.position.set(pan, lift, 0);
		camera.zoom = 1 + scroll * 0.09;
		camera.setViewOffset(
			1000,
			800,
			(outside ? 325 : 0) - (pan * 1000) / pivot,
			(outside ? -30 : 135) + (lift * 1000) / pivot,
			1000,
			800
		);
		if (!still && !root.contains('starting')) travel += dt;
		animateCoast(travel - 8);
		if (train) {
			const t = 1 - Math.abs((travel % 42) / 21 - 1);
			// Slow on the approach, pass completely beyond the camera, then retrace the line.
			train.position.z = 2070 - 2180 * t * t * (3 - 2 * t);
			material.uniforms.carriage.value = train.position.z;
		}
		renderer.render(world, camera);
		if (!canvas.hasAttribute('data-rendered')) canvas.dataset.rendered = '';
		if (!still) schedule();
	}
	function schedule() {
		if (active && !frame) frame = requestAnimationFrame(draw);
	}
	function pointer(e: PointerEvent) {
		if (e.pointerType !== 'mouse') return;
		const r = canvas.getBoundingClientRect();
		targetX =
			e.type === 'pointerleave'
				? 0
				: Math.max(-1, Math.min(1, ((e.clientX - r.left) * 2) / r.width - 1));
		targetY = e.type === 'pointerleave' ? 0 : 1 - ((e.clientY - r.top) * 2) / r.height;
		schedule();
	}
	function position() {
		const r = region.getBoundingClientRect();
		targetScroll = Math.min(1, Math.max(0, (outside ? -r.top : r.bottom - innerHeight) / r.height));
		schedule();
	}
	const size = new ResizeObserver(() => {
		const width = Math.min(1920, Math.round(canvas.clientWidth * devicePixelRatio));
		renderer.setSize(width, Math.round(width * 0.8), false);
		position();
	});
	const visibility = new IntersectionObserver(([entry]) => {
		active = entry.isIntersecting;
		if (active) position();
	});
	const theme = new MutationObserver(schedule);
	theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
	size.observe(canvas);
	visibility.observe(canvas);
	const events = new AbortController();
	const { signal } = events;
	region.addEventListener('pointermove', pointer, { signal });
	region.addEventListener('pointerleave', pointer, { signal });
	window.addEventListener('scroll', position, { signal, passive: true });
	reduced.addEventListener('change', schedule, { signal });
	canvas.addEventListener(
		'webglcontextlost',
		() => {
			delete canvas.dataset.rendered;
		},
		{ signal }
	);
	canvas.addEventListener('webglcontextrestored', schedule, { signal });
	return {
		destroy() {
			events.abort();
			size.disconnect();
			visibility.disconnect();
			theme.disconnect();
			cancelAnimationFrame(frame);
			for (const child of world.children)
				if (child instanceof Mesh) {
					child.geometry.dispose();
					if (child.material !== material) child.material.dispose();
				}
			material.dispose();
			renderer.dispose();
		}
	};
}
