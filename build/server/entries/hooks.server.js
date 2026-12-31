// src/hooks.server.ts
var handle = async ({ event, resolve }) => {
	const { pathname } = event.url;
	const m = pathname.match(/^\/archive\/(\d{4})(\/.*)?$/);
	if (m && !/\.\w+$/.test(pathname)) {
		if (!pathname.endsWith("/")) return new Response(null, {
			status: 308,
			headers: { location: pathname + "/" }
		});
		const res = await event.fetch(`${pathname}index.html`);
		const page = res.ok ? res : await event.fetch(`/archive/${m[1]}/index.html`);
		if (page.ok) return new Response(await page.text(), { headers: {
			"content-type": "text/html; charset=utf-8",
			"x-robots-tag": "noindex",
			"cache-control": "public, max-age=3600"
		} });
	}
	event.request.headers.get("x-amp-portal-origin") ?? `${event.url.host}`;
	const response = await resolve(event, {});
	response.headers.set("x-content-type-options", "nosniff");
	response.headers.set("referrer-policy", "strict-origin-when-cross-origin");
	return response;
};
export { handle };

//# sourceMappingURL=hooks.server.js.map