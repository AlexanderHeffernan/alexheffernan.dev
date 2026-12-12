// Move the artwork, never the scroll position or the button's hit area.
export function parallax(node: HTMLElement, view: 'harbour' | 'desk' | undefined) {
	if (!view) return;
	const reduced = matchMedia('(prefers-reduced-motion: reduce)');
	const layers = Array.from(node.querySelectorAll<SVGElement>('[data-depth]'));
	let frame = 0, last = 0;
	let x = 0, y = 0, progress = 0;
	let targetX = 0, targetY = 0, targetProgress = 0;

	function draw(now: number) {
		const ease = 1 - Math.exp(-Math.max(0, Math.min(now - last, 48)) / 105);
		last = now;
		x += (targetX - x) * ease;
		y += (targetY - y) * ease;
		progress += (targetProgress - progress) * ease;
		const moving = Math.max(Math.abs(targetX-x), Math.abs(targetY-y), Math.abs(targetProgress-progress)) > .0005;
		if (!moving) { x = targetX; y = targetY; progress = targetProgress; }
		for (const layer of layers) {
			const depth = Number(layer.dataset.depth);
			const lift = view === 'desk' ? -65 + 74 * depth : 123 - 110 * depth;
			// Bleed the moving edges past the frame. The canopy pivots at the trunk instead.
			const zoom = 1 + progress * (.025 + .11 * depth) + (view === 'harbour' ? .055 * depth : 0);
			const pan = layer.hasAttribute('data-anchor') ? 0 : x * depth * 2.3;
			const rise = (lift * progress + y * depth * 13) / 8;
			layer.style.transform = `perspective(max(1400px, 120vw)) translate3d(${pan}%,${rise}%,0) rotateY(${-x*depth*4}deg) rotateX(${(y+progress)*depth*3}deg) scale(${zoom})`;
		}
		frame = moving ? requestAnimationFrame(draw) : 0;
	}
	function schedule() {
		if (!frame) { last = performance.now(); frame = requestAnimationFrame(draw); }
	}
	function scroll() {
		const { top, height } = node.getBoundingClientRect();
		const position = view === 'desk' ? (top + height * .84 - innerHeight) / height : -top / height;
		const next = Math.max(0, Math.min(1, position));
		if (next !== targetProgress) { targetProgress = next; schedule(); }
	}
	function point(event: PointerEvent) {
		if (event.pointerType !== 'mouse') return;
		const rect = node.getBoundingClientRect();
		targetX = event.type === 'pointerleave' ? 0 : .5 - (event.clientX - rect.left) / rect.width;
		targetY = event.type === 'pointerleave' ? 0 : .5 - (event.clientY - rect.top) / rect.height;
		schedule();
	}
	function stop() {
		cancelAnimationFrame(frame);
		frame = x = y = progress = targetX = targetY = targetProgress = 0;
		for (const layer of layers) layer.style.removeProperty('transform');
		window.removeEventListener('scroll', scroll);
		window.removeEventListener('resize', scroll);
		node.removeEventListener('pointermove', point);
		node.removeEventListener('pointerleave', point);
	}
	function start() {
		if (reduced.matches) return stop();
		window.addEventListener('scroll', scroll, { passive: true });
		window.addEventListener('resize', scroll);
		node.addEventListener('pointermove', point);
		node.addEventListener('pointerleave', point);
		scroll();
		schedule();
	}
	start();
	reduced.addEventListener('change', start);
	return { destroy() { stop(); reduced.removeEventListener('change', start); } };
}
