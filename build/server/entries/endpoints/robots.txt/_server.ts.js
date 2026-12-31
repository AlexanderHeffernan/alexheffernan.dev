// src/routes/robots.txt/+server.ts
var prerender = true;
var GET = () => new Response(`User-agent: *\nAllow: /\nDisallow: /archive/2025/\nDisallow: /archive/2026/\n\nSitemap: https://alexheffernan.dev/sitemap.xml\n`, { headers: { "content-type": "text/plain" } });
export { GET, prerender };

//# sourceMappingURL=_server.ts.js.map