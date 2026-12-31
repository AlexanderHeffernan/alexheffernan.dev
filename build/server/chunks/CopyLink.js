import { h as escape_html, p as attr, t as attr_class } from "./server2.js";
import { n as onDestroy } from "./state.js";
// src/lib/CopyLink.svelte
function CopyLink($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { compact = false } = $$props;
		let label = "Copy link";
		let timer;
		onDestroy(() => clearTimeout(timer));
		$$renderer.push(`<button${attr_class("button ghost svelte-1t5xfue", void 0, { "compact": compact })} aria-live="polite"${attr("aria-label", compact ? label : void 0)}${attr("title", compact ? label : void 0)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 7l3-3a5 5 0 1 1 7 7l-3 3M7 10l-3 3a5 5 0 0 0 7 7l3-3M8 16l8-8"></path></svg>`);
		if (!compact) $$renderer.push(`<!--[0-->${escape_html(label)}`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></button>`);
	});
}
export { CopyLink as t };

//# sourceMappingURL=CopyLink.js.map