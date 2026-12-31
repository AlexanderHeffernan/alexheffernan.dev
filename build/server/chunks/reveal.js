// src/lib/reveal.ts
function prepareImages() {
	const classes = document.documentElement.classList;
	classes.add("mounted");
	async function show(img) {
		const src = img.src;
		try {
			await img.decode();
		} catch {}
		if (src === img.src) img.dataset.ready = "";
	}
	function loaded(event) {
		if (event.target instanceof HTMLImageElement && !openingImages.has(event.target)) show(event.target);
	}
	const openingImages = new Set(document.querySelectorAll("img[data-opening]"));
	document.addEventListener("load", loaded, true);
	document.addEventListener("error", loaded, true);
	const opening = Array.from(openingImages, show);
	for (const img of document.images) if (img.complete && !openingImages.has(img)) show(img);
	if (classes.contains("starting")) revealOpening(opening);
	return () => {
		document.removeEventListener("load", loaded, true);
		document.removeEventListener("error", loaded, true);
	};
}
async function revealOpening(opening) {
	const frame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));
	await frame();
	const sunrise = document.querySelector(".intro .sun")?.getAnimations() ?? [];
	await Promise.all([
		document.fonts.ready,
		...opening,
		Promise.allSettled(sunrise.map((a) => a.finished))
	]);
	await frame();
	await frame();
	document.documentElement.classList.remove("starting");
}
function showNow() {
	const onScreen = (el) => {
		const { top, bottom } = el.getBoundingClientRect();
		return bottom > 0 && top < innerHeight;
	};
	for (const el of document.querySelectorAll("[data-reveal]:not(.in)")) {
		if (!onScreen(el)) continue;
		el.style.transition = "none";
		el.classList.add("in");
		el.offsetWidth;
		el.style.removeProperty("transition");
	}
	for (const img of document.images) if (img.complete && onScreen(img)) img.dataset.ready = img.dataset.opening = "";
}
var relative = (iso, now = Date.now()) => {
	const mins = Math.max(0, Math.round((now - new Date(iso).getTime()) / 6e4));
	if (mins < 2) return "just now";
	if (mins < 60) return `${mins} min ago`;
	const hours = Math.round(mins / 60);
	if (hours < 24) return `${hours}h ago`;
	const days = Math.round(hours / 24);
	if (days < 30) return `${days}d ago`;
	const months = Math.round(days / 30);
	return months < 12 ? `${months}mo ago` : `${Math.round(months / 12)}y ago`;
};
var MONTHS = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
/** "2026-11" → "Nov 2026", "2026-11-29" → "29 Nov 2026" */
var formatDate = (s) => {
	const [y, m, d] = s.split("-");
	const month = MONTHS[Number(m) - 1];
	return d ? `${Number(d)} ${month} ${y}` : `${month} ${y}`;
};
export { showNow as i, prepareImages as n, relative as r, formatDate as t };

//# sourceMappingURL=reveal.js.map