export function prepareImages() {
	const classes = document.documentElement.classList;
	classes.add('mounted');
	async function show(img: HTMLImageElement) {
		const src = img.src;
		try {
			await img.decode();
		} catch {
			// A broken image should still show its alt text.
		}
		if (src === img.src) img.dataset.ready = '';
	}
	function loaded(event: Event) {
		if (event.target instanceof HTMLImageElement && !openingImages.has(event.target)) show(event.target);
	}
	const openingImages = new Set(document.querySelectorAll<HTMLImageElement>('img[data-opening]'));
	document.addEventListener('load', loaded, true);
	document.addEventListener('error', loaded, true);
	const opening = Array.from(openingImages, show);
	for (const img of document.images) {
		if (img.complete && !openingImages.has(img)) show(img);
	}
	if (classes.contains('starting')) void revealOpening(opening);
	return () => {
		document.removeEventListener('load', loaded, true);
		document.removeEventListener('error', loaded, true);
	};
}

async function revealOpening(opening: Promise<void>[]) {
	const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
	// Let the clock and initial theme render before asking which fonts are in use.
	await frame();
	const sunrise = document.querySelector('.intro .sun')?.getAnimations() ?? [];
	await Promise.all([document.fonts.ready, ...opening, Promise.allSettled(sunrise.map(a => a.finished))]);
	await frame();
	await frame();
	document.documentElement.classList.remove('starting');
}

// Fade elements with [data-reveal] in as they scroll into view.
export function reveal(root: HTMLElement) {
	const io = new IntersectionObserver(
		(entries) => {
			for (const e of entries) {
				if (e.isIntersecting) {
					e.target.classList.add('in');
					io.unobserve(e.target);
				}
			}
		},
		{ rootMargin: '0px 0px 40px 0px' }
	);
	const scan = () => root.querySelectorAll('[data-reveal]:not(.in)').forEach((el) => io.observe(el));
	scan();
	const mo = new MutationObserver(scan);
	mo.observe(root, { childList: true, subtree: true });
	return { destroy: () => (io.disconnect(), mo.disconnect()) };
}

export const relative = (iso: string, now = Date.now()) => {
	const mins = Math.max(0, Math.round((now - new Date(iso).getTime()) / 60_000));
	if (mins < 2) return 'just now';
	if (mins < 60) return `${mins} min ago`;
	const hours = Math.round(mins / 60);
	if (hours < 24) return `${hours}h ago`;
	const days = Math.round(hours / 24);
	if (days < 30) return `${days}d ago`;
	const months = Math.round(days / 30);
	return months < 12 ? `${months}mo ago` : `${Math.round(months / 12)}y ago`;
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** "2026-11" → "Nov 2026", "2026-11-29" → "29 Nov 2026" */
export const formatDate = (s: string) => {
	const [y, m, d] = s.split('-');
	const month = MONTHS[Number(m) - 1];
	return d ? `${Number(d)} ${month} ${y}` : `${month} ${y}`;
};
