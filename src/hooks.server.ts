import type { Handle } from '@sveltejs/kit/hooks';
import { dev } from '$app/env';

const SITE = 'https://alexheffernan.dev';

// Archived portfolios are static files under static/archive/<year>/. Serve the
// index.html of a snapshot directory for extensionless paths like /archive/2026/writing/.
export const handle: Handle = async ({ event, resolve }) => {
	const { pathname } = event.url;
	const m = pathname.match(/^\/archive\/(\d{4})(\/.*)?$/);
	if (m && !/\.\w+$/.test(pathname)) {
		if (!pathname.endsWith('/')) return new Response(null, { status: 308, headers: { location: pathname + '/' } });
		const res = await event.fetch(`${pathname}index.html`);
		// The 2025 site is a single-page app; unknown paths fall back to its root.
		const page = res.ok ? res : await event.fetch(`/archive/${m[1]}/index.html`);
		if (page.ok) {
			return new Response(await page.text(), {
				headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex', 'cache-control': 'public, max-age=3600' }
			});
		}
	}
	// In development, share cards come from the preview itself, since the live site may not have them yet.
	const preview = event.request.headers.get('x-amp-portal-origin') ?? `https://${event.url.host}`;
	const response = await resolve(event, dev ? { transformPageChunk: ({ html }) => html.replaceAll(`content="${SITE}/og/`, `content="${preview}/og/`) } : {});
	response.headers.set('x-content-type-options', 'nosniff');
	response.headers.set('referrer-policy', 'strict-origin-when-cross-origin');
	return response;
};
