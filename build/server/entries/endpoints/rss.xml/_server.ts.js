import { a as profile, i as posts } from "../../../chunks/content.js";
// src/routes/rss.xml/+server.ts
var prerender = true;
var esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
var GET = () => {
	const items = posts.map((p) => `<item>
<title>${esc(p.title)}</title>
<link>${profile.url}/writing/${p.slug}</link>
<guid>${profile.url}/writing/${p.slug}</guid>
<pubDate>${(/* @__PURE__ */ new Date(p.date + "T09:00:00+13:00")).toUTCString()}</pubDate>
<description>${esc(p.description)}</description>
<content:encoded><![CDATA[${p.html.replace(/(src|href)="\//g, `$1="${profile.url}/`)}]]></content:encoded>
</item>`).join("\n");
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
<channel>
<title>Alex Heffernan: Writing</title>
<link>${profile.url}/#writing</link>
<atom:link href="${profile.url}/rss.xml" rel="self" type="application/rss+xml"/>
<description>${esc(profile.description)}</description>
<language>en-nz</language>
${items}
</channel>
</rss>`;
	return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
};
export { GET, prerender };

//# sourceMappingURL=_server.ts.js.map