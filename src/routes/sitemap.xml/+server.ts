import { posts, projects, profile } from '#lib/server/content.ts';

export const prerender = true;

export const GET = () => {
	const today = new Date().toISOString().slice(0, 10);
	const urls: [string, string][] = [
		['/', today],
		['/projects', today],
		['/writing', posts[0]?.date ?? today],
		['/archive', today],
		...projects.map((p): [string, string] => [`/projects/${p.slug}`, `${p.date}-01`]),
		...posts.map((p): [string, string] => [`/writing/${p.slug}`, p.updated ?? p.date])
	];
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([path, mod]) => `<url><loc>${profile.url}${path === '/' ? '' : path}</loc><lastmod>${mod}</lastmod></url>`).join('\n')}
</urlset>`;
	return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
};
