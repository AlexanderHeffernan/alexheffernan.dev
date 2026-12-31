import { c as stringify, h as escape_html, i as ensure_array_like, l as html, n as attr_style, p as attr, r as derived } from "../../../../chunks/server2.js";
import { t as Seo } from "../../../../chunks/Seo.js";
import { t as CopyLink } from "../../../../chunks/CopyLink.js";
import { r as Icon } from "../../../../chunks/state.js";
import { t as formatDate } from "../../../../chunks/reveal.js";
// src/routes/writing/[slug]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data } = $$props;
		const post = derived(() => data.post);
		const url = derived(() => `https://alexheffernan.dev/writing/${post().slug}`);
		const share = derived(() => `https://x.com/intent/post?text=${encodeURIComponent(post().title)}&url=${encodeURIComponent(url())}&via=AlexH2035`);
		let progress = 0;
		Seo($$renderer, {
			title: post().title,
			description: post().description,
			image: `/og/writing/${post().slug}.png`,
			type: "article",
			published: post().date,
			modified: post().updated ?? post().date,
			jsonld: [{
				"@type": "BlogPosting",
				headline: post().title,
				description: post().description,
				datePublished: post().date,
				dateModified: post().updated ?? post().date,
				url: url(),
				mainEntityOfPage: url(),
				image: `https://alexheffernan.dev/og/writing/${post().slug}.png`,
				keywords: post().tags.join(", "),
				timeRequired: `PT${post().readingMinutes}M`,
				author: {
					"@id": "https://alexheffernan.dev/#alex",
					"@type": "Person",
					name: "Alexander Heffernan",
					url: "https://alexheffernan.dev"
				}
			}, {
				"@type": "BreadcrumbList",
				itemListElement: [{
					"@type": "ListItem",
					position: 1,
					name: "Writing",
					item: "https://alexheffernan.dev/#writing"
				}, {
					"@type": "ListItem",
					position: 2,
					name: post().title,
					item: url()
				}]
			}]
		});
		$$renderer.push(`<!----> <div class="progress svelte-1k78aqt"${attr_style(`transform: scaleX(${stringify(progress)})`)} aria-hidden="true"></div> <article class="page svelte-1k78aqt"><header class="wrap svelte-1k78aqt"><a class="back svelte-1k78aqt" href="/#writing">`);
		Icon($$renderer, {
			name: "back",
			size: 16
		});
		$$renderer.push(`<!----> Writing</a> <p class="meta svelte-1k78aqt"><time${attr("datetime", post().date)}>${escape_html(formatDate(post().date))}</time> · ${escape_html(post().readingMinutes)} min read</p> <h1 class="svelte-1k78aqt">${escape_html(post().title)}</h1> <p class="dek svelte-1k78aqt">${escape_html(post().description)}</p> <ul class="chips"><!--[-->`);
		const each_array = ensure_array_like(post().tags);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let t = each_array[$$index];
			$$renderer.push(`<li class="chip">${escape_html(t)}</li>`);
		}
		$$renderer.push(`<!--]--></ul></header> `);
		if (post().cover) $$renderer.push(`<!--[0--><figure class="cover svelte-1k78aqt"><img${attr("src", post().cover)}${attr("alt", post().coverAlt ?? "")} width="1600" height="900" class="svelte-1k78aqt"/></figure>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="prose body svelte-1k78aqt">${html(post().html)}</div> <footer class="body end svelte-1k78aqt"><img src="/images/headshot.webp" alt="" width="56" height="56" loading="lazy" class="svelte-1k78aqt"/> <div><p class="svelte-1k78aqt"><strong class="svelte-1k78aqt">Thanks for reading.</strong> I'm Alex, a software engineer in Wellington building with AI. If this was useful, I'd love to hear what you think.</p> <div class="cta svelte-1k78aqt"><!---->`);
		CopyLink($$renderer, {});
		$$renderer.push(`<!----> <a class="button ghost"${attr("href", share())} rel="noopener">`);
		Icon($$renderer, { name: "x" });
		$$renderer.push(`<!----> Share on X</a></div></div></footer> `);
		if (data.more.length) {
			$$renderer.push(`<!--[0--><section class="body more svelte-1k78aqt"><h2 class="svelte-1k78aqt">Keep reading</h2> <!--[-->`);
			const each_array_1 = ensure_array_like(data.more);
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let p = each_array_1[$$index_1];
				$$renderer.push(`<a${attr("href", `/writing/${stringify(p.slug)}`)} class="svelte-1k78aqt"><time${attr("datetime", p.date)} class="svelte-1k78aqt">${escape_html(formatDate(p.date))}</time><strong class="svelte-1k78aqt">${escape_html(p.title)}</strong></a>`);
			}
			$$renderer.push(`<!--]--></section>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></article>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map