import { a as head, h as escape_html, i as ensure_array_like, l as html, p as attr, r as derived } from "./server2.js";
import { t as page } from "./state.js";
// src/lib/Seo.svelte
function Seo($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const SITE = "https://alexheffernan.dev";
		let { title, description, image = "/og/home.png", type = "website", published, modified, jsonld = [] } = $$props;
		const canonical = derived(() => SITE + page.url.pathname.replace(/\/$/, "") || SITE);
		const fullTitle = derived(() => title.includes("Alex Heffernan") ? title : `${title} · Alex Heffernan`);
		const imageUrl = derived(() => image.startsWith("http") ? image : SITE + image);
		const ld = derived(() => jsonld.map((j) => JSON.stringify({
			"@context": "https://schema.org",
			...j
		}).replace(/</g, "\\u003c")));
		head("1mw5or0", $$renderer, ($$renderer) => {
			$$renderer.push(`<meta name="description"${attr("content", description)}/> <link rel="canonical"${attr("href", canonical())}/> <meta property="og:site_name" content="Alex Heffernan"/> <meta property="og:title"${attr("content", fullTitle())}/> <meta property="og:description"${attr("content", description)}/> <meta property="og:url"${attr("content", canonical())}/> <meta property="og:type"${attr("content", type)}/> <meta property="og:image"${attr("content", imageUrl())}/> <meta property="og:image:width" content="1200"/> <meta property="og:image:height" content="630"/> <meta property="og:image:alt"${attr("content", title)}/> <meta property="og:locale" content="en_NZ"/> `);
			if (published) $$renderer.push(`<!--[0--><meta property="article:published_time"${attr("content", published)}/>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (modified) $$renderer.push(`<!--[0--><meta property="article:modified_time"${attr("content", modified)}/>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <meta name="twitter:card" content="summary_large_image"/> <meta name="twitter:site" content="@AlexH2035"/> <meta name="twitter:creator" content="@AlexH2035"/> <meta name="twitter:title"${attr("content", fullTitle())}/> <meta name="twitter:description"${attr("content", description)}/> <meta name="twitter:image"${attr("content", imageUrl())}/> <!--[-->`);
			const each_array = ensure_array_like(ld());
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let json = each_array[$$index];
				$$renderer.push(`${html(`<script type="application/ld+json">${json}<\/script>`)}`);
			}
			$$renderer.push(`<!--]-->`);
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>${escape_html(fullTitle())}</title>`);
			});
		});
	});
}
export { Seo as t };

//# sourceMappingURL=Seo.js.map