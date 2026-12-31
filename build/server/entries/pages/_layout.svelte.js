import { a as head, c as stringify, h as escape_html, i as ensure_array_like, n as attr_style, p as attr, r as derived, t as attr_class } from "../../chunks/server2.js";
import { r as Icon, t as page } from "../../chunks/state.js";
import { n as setTheme } from "../../chunks/theme.js";
import { i as showNow, t as formatDate } from "../../chunks/reveal.js";
import { n as onNavigate } from "../../chunks/navigation.js";
// node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2?url
var bricolage_grotesque_latin_wght_normal_default = "/_app/immutable/assets/bricolage-grotesque-latin-wght-normal.DLoelf7F.woff2";
// node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url
var geist_latin_wght_normal_default = "/_app/immutable/assets/geist-latin-wght-normal.BgDaEnEv.woff2";
// src/lib/Mark.svelte
function Mark($$renderer) {
	$$renderer.push(`<svg width="44" height="44" viewBox="0 0 52 48" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="4.6" stroke-linecap="round"><path pathLength="1" d="M4 40C15 27 30 5 34 5C38 5 22 42 31 41Q35 41 38 36" class="svelte-1y21oya"></path><path pathLength="1" d="M5 31Q24 24 46 22" class="svelte-1y21oya"></path></g><circle cx="46" cy="36" r="3.5" fill="var(--accent)" class="svelte-1y21oya"></circle></svg>`);
}
// src/lib/FirstLight.svelte
function FirstLight($$renderer) {
	$$renderer.push(`<div class="intro svelte-1bcwxi1" role="progressbar" aria-label="Loading portfolio"><div class="light svelte-1bcwxi1"><svg viewBox="0 0 400 200" aria-hidden="true" class="svelte-1bcwxi1"><defs><radialGradient id="first-light"><stop stop-color="var(--light,#fff1a7)"></stop><stop offset=".24" stop-color="var(--gold,#ffa058)"></stop><stop offset=".5" stop-color="var(--rose,#ee4868)" stop-opacity=".68"></stop><stop offset="1" stop-color="var(--zenith,#763786)" stop-opacity="0"></stop></radialGradient></defs><ellipse cx="200" cy="105" rx="195" ry="95" fill="url(#first-light)"></ellipse><clipPath id="headlands"><path d="M0 0h400v105H0z"></path></clipPath><g clip-path="url(#headlands)"><circle class="sun svelte-1bcwxi1" cx="200" cy="80" r="30" fill="var(--light,#fffac1)"></circle></g><path fill="var(--light,#ffcf89)" opacity=".63" d="M91 66l82 6-29 1zm135 13 91-16-54 13 9-3zM145 54l39 6-9 1z"></path><path fill="var(--far,#af4662)" d="M62 102l54-11 13 4 20-5 16 7 11-2 17 6 22-9 6 1 22-10 12 2 8-4 22 10 18 2 35 14H62z"></path><path fill="#33204d" d="M22 92l65-9 14 4 10-2 9 4 18 1 19 9 15-2 30 8 19-6 6 2 26-9 24-1 19-7 53 9 19 15H22z"></path><path fill="#07091a" d="M0 80l64-5 36 13 14 1 20 9 15 2 33 8h-55l44 5-23 1 23 3-59 5-47 12L0 162ZM400 62l-69 18-32 12-21 2-20 11-33 6 39 1-30 4 40 4 27 11 99 16Z"></path><g fill="var(--light,#fff4ae)"><!--[-->`);
	const each_array = ensure_array_like(Array(13));
	for (let i = 0, $$length = each_array.length; i < $$length; i++) {
		each_array[i];
		$$renderer.push(`<path class="wake svelte-1bcwxi1"${attr_style(`animation-delay:${stringify(-i * .43)}s`)}${attr("d", `M${stringify(170 + i * 1.8)} ${stringify(109 + i * 2 + i * i * .2)}l${stringify(55 - i * 3.4)} -.6 -8 1.4 -7 .5z`)}></path>`);
	}
	$$renderer.push(`<!--]--></g></svg> <div class="signature svelte-1bcwxi1">`);
	Mark($$renderer, {});
	$$renderer.push(`<!----></div></div></div>`);
}
// src/routes/+layout.svelte
function _layout($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data, children } = $$props;
		const profile = derived(() => data.profile), archive = derived(() => data.archive), updated = derived(() => data.updated);
		let floating = false;
		let open = false;
		let past = false;
		let clock = {};
		let override = void 0;
		const theme = setTheme({
			get hour() {
				return Number(clock.hour);
			},
			get minute() {
				return clock.minute;
			},
			get weekday() {
				return clock.weekday;
			},
			get automatic() {
				return override === void 0;
			},
			get night() {
				return override ?? (this.hour < 6 || this.hour >= 20);
			},
			toggle(event) {
				for (const el of document.querySelectorAll(".horizon :is(.body, .leaving, .glow)")) {
					const moving = el.getAnimations().some((a) => a.playState === "running");
					const style = getComputedStyle(el);
					const y = `${new DOMMatrixReadOnly(style.transform === "none" ? void 0 : style.transform).f}px`;
					for (const [key, value] of [
						["--y0", y],
						["--y1", y],
						["--o0", style.opacity],
						["--o1", style.opacity]
					]) if (moving) el.style.setProperty(key, value);
					else el.style.removeProperty(key);
				}
				override = !theme.night;
				if (!("registerProperty" in CSS) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
				const scene = event.currentTarget.closest(".scene, .studio");
				const target = scene.querySelector(override ? ".horizon.night" : ".horizon.day");
				const { left, top, width, height } = target.getBoundingClientRect();
				const x = event.detail ? event.clientX - left : width * .486;
				const y = event.detail ? event.clientY - top : height * .334;
				const feather = Math.min(150, width * .18);
				const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) + feather;
				const moving = scene.querySelector(".horizon[data-wave]");
				const layer = moving ?? target;
				const style = getComputedStyle(layer);
				const from = (key, fallback) => moving ? style.getPropertyValue(key) : `${fallback}px`;
				const start = {
					"--wave-radius": from("--wave-radius", 0),
					"--wave-x": from("--wave-x", x),
					"--wave-y": from("--wave-y", y)
				};
				const end = {
					"--wave-radius": layer === target ? `${radius}px` : "0px",
					"--wave-x": `${x}px`,
					"--wave-y": `${y}px`
				};
				const distance = Math.abs(parseFloat(end["--wave-radius"]) - parseFloat(start["--wave-radius"]));
				moving?.getAnimations()[0]?.cancel();
				layer.dataset.wave = "";
				layer.style.setProperty("--feather", `${feather}px`);
				const wave = layer.animate([start, end].map((frame) => ({
					...frame,
					zIndex: 2
				})), {
					fill: "forwards",
					duration: moving ? 120 + 650 * Math.min(distance / radius, 1) : 1050,
					easing: moving ? "cubic-bezier(.16,.53,.32,1)" : "cubic-bezier(.28,.14,.29,1)"
				});
				wave.onfinish = () => {
					if (wave.playState !== "finished") return;
					delete layer.dataset.wave;
					wave.cancel();
				};
			}
		});
		onNavigate((navigation) => {
			const { from, to } = navigation;
			if (!to || from?.url.pathname === to.url.pathname) return;
			const root = document.documentElement;
			root.style.scrollBehavior = "auto";
			const settle = () => setTimeout(() => root.style.removeProperty("scroll-behavior"), 100);
			if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
				navigation.complete.then(settle, settle);
				return;
			}
			const slug = to.params?.slug ?? from?.params?.slug;
			let icon = null;
			const lift = () => {
				icon?.style.removeProperty("view-transition-name");
				icon = document.querySelector(`[data-icon="${slug}"]`);
				if (!icon) return;
				icon.style.setProperty("view-transition-name", "project-icon");
			};
			return new Promise((resolve) => {
				lift();
				document.startViewTransition(async () => {
					resolve();
					await navigation.complete.catch(() => {});
					showNow();
					lift();
				}).finished.finally(() => {
					icon?.style.removeProperty("view-transition-name");
					settle();
				});
			});
		});
		const nav = [
			{
				href: "/#projects",
				match: "/projects/",
				label: "Projects"
			},
			{
				href: "/#experience",
				label: "Experience"
			},
			{
				href: "/#education",
				label: "Education"
			},
			{
				href: "/#writing",
				match: "/writing/",
				label: "Writing"
			}
		];
		head("12qhfyh", $$renderer, ($$renderer) => {
			$$renderer.push(`<link rel="preload"${attr("href", bricolage_grotesque_latin_wght_normal_default)} as="font" type="font/woff2" crossorigin="anonymous"/> <link rel="preload"${attr("href", geist_latin_wght_normal_default)} as="font" type="font/woff2" crossorigin="anonymous"/> <link rel="alternate" type="application/rss+xml" title="Alex Heffernan: Writing" href="/rss.xml"/>`);
		});
		if (page.url.pathname === "/") {
			$$renderer.push("<!--[0-->");
			FirstLight($$renderer, {});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <a class="skip" href="#main">Skip to content</a> <div${attr_class("nav-shell svelte-12qhfyh", void 0, {
			"floating": floating,
			"open": open
		})}><nav class="nav svelte-12qhfyh" aria-label="Main"><a class="brand svelte-12qhfyh" href="/#top" aria-label="Alex Heffernan, home">`);
		Mark($$renderer, {});
		$$renderer.push(`<!----></a> <button class="menu svelte-12qhfyh"${attr("aria-expanded", open)} aria-controls="sections">${escape_html("Menu")} <span class="svelte-12qhfyh"></span></button> <div id="sections" class="links svelte-12qhfyh"><!--[-->`);
		const each_array = ensure_array_like(nav);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let item = each_array[$$index];
			$$renderer.push(`<a${attr("href", item.href)}${attr("aria-current", item.match && page.url.pathname.startsWith(item.match) ? "page" : void 0)} class="svelte-12qhfyh">${escape_html(item.label)}</a>`);
		}
		$$renderer.push(`<!--]--></div> <div class="socials svelte-12qhfyh"><a class="icon svelte-12qhfyh"${attr("href", profile().links.github)} aria-label="GitHub" rel="me noopener">`);
		Icon($$renderer, { name: "github" });
		$$renderer.push(`<!----></a> <a class="icon svelte-12qhfyh"${attr("href", profile().links.x)} aria-label="X" rel="me noopener">`);
		Icon($$renderer, { name: "x" });
		$$renderer.push(`<!----></a> <a class="icon hide-sm svelte-12qhfyh"${attr("href", profile().links.linkedin)} aria-label="LinkedIn" rel="me noopener">`);
		Icon($$renderer, { name: "linkedin" });
		$$renderer.push(`<!----></a> <a class="button ghost small svelte-12qhfyh" href="/#contact">Contact `);
		Icon($$renderer, { name: "external" });
		$$renderer.push(`<!----></a></div></nav></div> <main id="main" class="svelte-12qhfyh">`);
		children($$renderer);
		$$renderer.push(`<!----></main> <footer${attr_class("footer wrap svelte-12qhfyh", void 0, { "past": past })}><button class="archive svelte-12qhfyh"${attr("aria-expanded", past)} aria-controls="past"><span class="thumbs svelte-12qhfyh" aria-hidden="true"><!--[-->`);
		const each_array_1 = ensure_array_like(archive().slice(0, 3));
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let site = each_array_1[$$index_1];
			$$renderer.push(`<img${attr("src", site.cover)} alt="" width="72" height="45" loading="lazy" class="svelte-12qhfyh"/>`);
		}
		$$renderer.push(`<!--]--></span> <span class="svelte-12qhfyh">Past versions `);
		Icon($$renderer, {
			name: "arrow",
			size: 13
		});
		$$renderer.push(`<!----></span></button> <div class="drawer svelte-12qhfyh" id="past"${attr("inert", true, true)}><ul class="svelte-12qhfyh"><!--[-->`);
		const each_array_2 = ensure_array_like(archive());
		for (let i = 0, $$length = each_array_2.length; i < $$length; i++) {
			let site = each_array_2[i];
			$$renderer.push(`<li${attr_style(`--i: ${stringify(i)}`)} class="svelte-12qhfyh"><a${attr("href", site.path)} class="svelte-12qhfyh"><img${attr("src", site.cover)}${attr("alt", `The ${stringify(site.year)} version of this site`)} width="120" height="75" loading="lazy" class="svelte-12qhfyh"/> <span class="svelte-12qhfyh"><b class="svelte-12qhfyh">${escape_html(site.year)}</b></span></a></li>`);
		}
		$$renderer.push(`<!--]--></ul></div> <p class="updated svelte-12qhfyh">Updated <time${attr("datetime", updated())}${attr("title", formatDate(updated().slice(0, 10)))}>${escape_html(formatDate(updated().slice(0, 10)))}</time></p></footer>`);
	});
}
export { _layout as default };

//# sourceMappingURL=_layout.svelte.js.map