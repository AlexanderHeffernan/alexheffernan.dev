export const prerender = true;
export const GET = () =>
	new Response(`User-agent: *\nAllow: /\nDisallow: /archive/2025/\nDisallow: /archive/2026/\n\nSitemap: https://alexheffernan.dev/sitemap.xml\n`, {
		headers: { 'content-type': 'text/plain' }
	});
