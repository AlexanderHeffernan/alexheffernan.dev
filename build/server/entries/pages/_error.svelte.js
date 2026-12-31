import { a as head, h as escape_html } from "../../chunks/server2.js";
import { r as Icon, t as page } from "../../chunks/state.js";
// src/routes/+error.svelte
function _error($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		head("1j96wlh", $$renderer, ($$renderer) => {
			$$renderer.push(`<meta name="robots" content="noindex"/>`);
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>${escape_html(page.status)} · Alex Heffernan</title>`);
			});
		});
		$$renderer.push(`<section class="wrap err svelte-1j96wlh"><p class="eyebrow svelte-1j96wlh">Error ${escape_html(page.status)}</p> <h1 class="svelte-1j96wlh">${escape_html(page.status === 404 ? "Nothing here" : "Something broke")} <em>${escape_html(page.status === 404 ? "yet." : "on my end.")}</em></h1> <p class="svelte-1j96wlh">${escape_html(page.status === 404 ? "This page doesn't exist, or it moved when I rebuilt the site." : page.error?.message)}</p> <div class="cta svelte-1j96wlh"><a class="button primary" href="/">Go home `);
		Icon($$renderer, { name: "arrow" });
		$$renderer.push(`<!----></a> <a class="button ghost" href="/#projects">See my projects</a> <a class="button ghost" href="/#writing">Read my writing</a></div></section>`);
	});
}
export { _error as default };

//# sourceMappingURL=_error.svelte.js.map