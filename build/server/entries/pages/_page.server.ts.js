import { a as profile, i as posts, n as featured } from "../../chunks/content.js";
// src/routes/+page.server.ts
var prerender = true;
var load = () => ({
	profile,
	projects: featured.map(({ html, metrics, ...p }) => p),
	posts: posts.map(({ html, ...p }) => p)
});
export { load, prerender };

//# sourceMappingURL=_page.server.ts.js.map