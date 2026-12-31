import { a as profile, i as posts, s as projects } from "../../../chunks/content.js";
// src/routes/sitemap.xml/+server.ts
var prerender = true;
var GET = () => {
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[
		["/", (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)],
		...projects.map((p) => [`/projects/${p.slug}`, `${p.date}-01`]),
		...posts.map((p) => [`/writing/${p.slug}`, p.updated ?? p.date])
	].map(([path, mod]) => `<url><loc>${profile.url}${path === "/" ? "" : path}</loc><lastmod>${mod}</lastmod></url>`).join("\n")}
</urlset>`;
	return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
};
export { GET, prerender };

//# sourceMappingURL=_server.ts.js.map