import { c as stringify, h as escape_html, i as ensure_array_like, l as html, n as attr_style, p as attr, r as derived, t as attr_class } from "../../../../chunks/server2.js";
import { t as Seo } from "../../../../chunks/Seo.js";
import { t as CopyLink } from "../../../../chunks/CopyLink.js";
import { r as Icon } from "../../../../chunks/state.js";
import { t as formatDate } from "../../../../chunks/reveal.js";
// src/lib/Player.svelte
function Player($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { src, poster, alt, active = true } = $$props;
		let paused = true;
		let preview = true;
		derived(() => 0);
		let idle = false;
		let full = false;
		let loading = true;
		$$renderer.push(`<div${attr_class("player svelte-15krbn2", void 0, {
			"idle": idle,
			"paused": paused,
			"preview": preview,
			"full": full
		})}><video${attr("src", src)}${attr("poster", poster)} playsinline=""${attr("loop", preview, true)} preload="metadata"${attr("aria-label", alt)} class="svelte-15krbn2"></video> `);
		$$renderer.push(`<!--[0--><button${attr_class("sound svelte-15krbn2", void 0, { "busy": loading })}${attr("aria-busy", loading)}><span class="disc svelte-15krbn2" aria-hidden="true"><svg viewBox="0 0 24 24" class="svelte-15krbn2"><path d="M8 5.5v13l11-6.5z"></path></svg> <i class="ring svelte-15krbn2"></i></span> <span class="label svelte-15krbn2">${escape_html("Play with sound")}</span></button>`);
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/routes/projects/[slug]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data } = $$props;
		const p = derived(() => data.project);
		const url = derived(() => `https://alexheffernan.dev/projects/${p().slug}`);
		const media = derived(() => p().media?.length ? p().media : p().cover ? [{
			src: p().cover,
			alt: `${p().title} preview`
		}] : []);
		const isVideo = (src) => src.endsWith(".mp4");
		let current = 0;
		let reading = "";
		Seo($$renderer, {
			title: `${p().title}: ${p().tagline}`,
			description: p().description,
			image: `/og/projects/${p().slug}.png`,
			type: "article",
			jsonld: [{
				"@type": /game/i.test(p().kind) ? "VideoGame" : /app|cli|crate|library/i.test(p().kind) ? "SoftwareApplication" : "CreativeWork",
				name: p().title,
				description: p().description,
				url: url(),
				dateCreated: p().date,
				author: {
					"@id": "https://alexheffernan.dev/#alex",
					"@type": "Person",
					name: "Alexander Heffernan"
				},
				...p().links.repo ? { codeRepository: p().links.repo } : {},
				...p().links.site ? { sameAs: p().links.site } : {},
				keywords: p().stack.join(", ")
			}, {
				"@type": "BreadcrumbList",
				itemListElement: [{
					"@type": "ListItem",
					position: 1,
					name: "Projects",
					item: "https://alexheffernan.dev/#projects"
				}, {
					"@type": "ListItem",
					position: 2,
					name: p().title,
					item: url()
				}]
			}]
		});
		$$renderer.push(`<!----> <article class="page svelte-gygcht"${attr_style(`--tone: ${stringify(p().accent ?? "var(--accent)")}`)}><div class="glow svelte-gygcht" aria-hidden="true"></div> <header class="head svelte-gygcht"><a class="back svelte-gygcht" href="/#projects" aria-label="Back to projects">`);
		Icon($$renderer, {
			name: "back",
			size: 18
		});
		$$renderer.push(`<!----></a> <div class="id svelte-gygcht">`);
		if (p().icon) $$renderer.push(`<!--[0--><img${attr_class("app-icon svelte-gygcht", void 0, { "pixel": p().icon.endsWith(".png") })}${attr("data-icon", p().slug)}${attr("src", p().icon)} alt="" width="56" height="56"/>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div><h1 class="svelte-gygcht">${escape_html(p().title)}</h1> <div class="meta svelte-gygcht">${escape_html(p().kind)} · <span class="svelte-gygcht">${escape_html(formatDate(p().date))}</span></div></div></div> <!---->`);
		CopyLink($$renderer, { compact: true });
		$$renderer.push(`<!----></header> <section class="stage svelte-gygcht"><div class="media svelte-gygcht">`);
		if (media().length) {
			$$renderer.push(`<!--[0--><section class="viewer svelte-gygcht" aria-roledescription="carousel"${attr("aria-label", `${stringify(p().title)} media`)}><div class="track svelte-gygcht" role="group" tabindex="0" aria-label="Use the arrow keys to move between items"><!--[-->`);
			const each_array = ensure_array_like(media());
			for (let i = 0, $$length = each_array.length; i < $$length; i++) {
				let m = each_array[i];
				$$renderer.push(`<figure class="slide svelte-gygcht"${attr("data-i", i)}${attr("aria-label", `${stringify(i + 1)} of ${stringify(media().length)}`)}><div class="backdrop svelte-gygcht"${attr_style(`background-image: url(${stringify(m.poster ?? (isVideo(m.src) ? "" : m.src))})`)}></div> `);
				if (isVideo(m.src) && m.audio) {
					$$renderer.push("<!--[0-->");
					Player($$renderer, {
						src: m.src,
						poster: m.poster,
						alt: m.alt,
						active: current === i
					});
				} else if (isVideo(m.src)) $$renderer.push(`<!--[1--><video class="clip svelte-gygcht"${attr("src", m.src)}${attr("poster", m.poster)} playsinline="" muted="" loop=""${attr("preload", i === 0 ? "metadata" : "none")}${attr("aria-label", m.alt)}></video>`);
				else $$renderer.push(`<!--[-1--><img${attr("src", m.src)}${attr("alt", m.alt)}${attr("loading", i === 0 ? "eager" : "lazy")} decoding="async" class="svelte-gygcht"/>`);
				$$renderer.push(`<!--]--></figure>`);
			}
			$$renderer.push(`<!--]--></div> `);
			if (media().length > 1) {
				$$renderer.push(`<!--[0--><button class="arrow back-arrow svelte-gygcht" aria-label="Previous">`);
				Icon($$renderer, {
					name: "back",
					size: 20
				});
				$$renderer.push(`<!----></button> <button class="arrow fwd-arrow svelte-gygcht" aria-label="Next">`);
				Icon($$renderer, {
					name: "arrow",
					size: 20
				});
				$$renderer.push(`<!----></button>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></section> `);
			if (media().length > 1) {
				$$renderer.push(`<!--[0--><ul class="thumbs svelte-gygcht"><!--[-->`);
				const each_array_1 = ensure_array_like(media());
				for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
					let m = each_array_1[i];
					$$renderer.push(`<li><button${attr("aria-label", `Show ${stringify(m.alt)}`)}${attr("aria-current", current === i)}${attr_class("svelte-gygcht", void 0, { "on": current === i })}><img${attr("src", m.poster ?? m.src)} alt="" loading="lazy" class="svelte-gygcht"/> `);
					if (isVideo(m.src)) $$renderer.push(`<!--[0--><span class="play svelte-gygcht" aria-hidden="true"></span>`);
					else $$renderer.push("<!--[-1-->");
					$$renderer.push(`<!--]--></button></li>`);
				}
				$$renderer.push(`<!--]--></ul>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="panel svelte-gygcht"><p class="tagline svelte-gygcht">${escape_html(p().tagline)}</p> <p class="summary svelte-gygcht">${escape_html(p().description)}</p> <div class="cta svelte-gygcht">`);
		if (p().links.site) {
			$$renderer.push(`<!--[0--><a class="button primary svelte-gygcht"${attr("href", p().links.site)} rel="noopener">${escape_html(p().links.siteLabel ?? "Check it out")} `);
			Icon($$renderer, { name: "external" });
			$$renderer.push(`<!----></a>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (p().links.repo) {
			$$renderer.push(`<!--[0--><a class="button ghost svelte-gygcht"${attr("href", p().links.repo)} rel="noopener">`);
			Icon($$renderer, { name: "github" });
			$$renderer.push(`<!----> Source</a>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> `);
		if (p().metrics) {
			$$renderer.push(`<!--[0--><dl class="metrics svelte-gygcht"><!--[-->`);
			const each_array_2 = ensure_array_like(p().metrics);
			for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
				let m = each_array_2[$$index_2];
				$$renderer.push(`<div class="svelte-gygcht"><dd class="svelte-gygcht">${escape_html(m.value)}</dd><dt class="svelte-gygcht">${escape_html(m.label)}</dt></div>`);
			}
			$$renderer.push(`<!--]--></dl>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <a class="story svelte-gygcht" href="#story">Read the story `);
		Icon($$renderer, {
			name: "arrow",
			size: 16
		});
		$$renderer.push(`<!----></a></div></section> <div class="wrap"><div class="layout svelte-gygcht"><!---->`);
		$$renderer.push(`<div class="prose" id="story">${html(p().html)}</div>`);
		$$renderer.push(`<!----> <aside class="svelte-gygcht">`);
		if (data.contents.length > 1) {
			$$renderer.push(`<!--[0--><nav class="contents svelte-gygcht" aria-labelledby="contents"><h2 id="contents" class="svelte-gygcht">On this page</h2> <!--[-->`);
			const each_array_3 = ensure_array_like(data.contents);
			for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
				let c = each_array_3[$$index_3];
				$$renderer.push(`<a${attr("href", `#${stringify(c.id)}`)}${attr("aria-current", reading === c.id ? "location" : void 0)} class="svelte-gygcht">${html(c.title)}</a>`);
			}
			$$renderer.push(`<!--]--></nav>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <h2 class="svelte-gygcht">Built with</h2> <ul class="chips"><!--[-->`);
		const each_array_4 = ensure_array_like(p().stack);
		for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
			let s = each_array_4[$$index_4];
			$$renderer.push(`<li class="chip">${escape_html(s)}</li>`);
		}
		$$renderer.push(`<!--]--></ul></aside></div> <a class="next card svelte-gygcht"${attr("href", `/projects/${stringify(data.next.slug)}`)}${attr_style(`--next: ${stringify(data.next.accent ?? "var(--accent)")}`)}>`);
		if (data.next.poster) $$renderer.push(`<!--[0--><img class="next-art svelte-gygcht"${attr("src", data.next.poster)} alt="" loading="lazy"/>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="next-copy svelte-gygcht"><span class="svelte-gygcht">Next project</span> <strong class="svelte-gygcht">`);
		if (data.next.icon) $$renderer.push(`<!--[0--><img${attr("data-icon", data.next.slug)}${attr("src", data.next.icon)} alt="" width="40" height="40" class="svelte-gygcht"/>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->${escape_html(data.next.title)}</strong> <p class="svelte-gygcht">${escape_html(data.next.tagline)}</p></div> `);
		Icon($$renderer, {
			name: "arrow",
			size: 22
		});
		$$renderer.push(`<!----></a></div></article>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map