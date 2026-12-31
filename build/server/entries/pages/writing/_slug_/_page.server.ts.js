import { t as error } from "../../../../chunks/exports.js";
import { i as posts, r as postBySlug } from "../../../../chunks/content.js";
// src/routes/writing/[slug]/+page.server.ts
var prerender = true;
var entries = () => posts.map((p) => ({ slug: p.slug }));
var load = ({ params }) => {
	const post = postBySlug(params.slug);
	if (!post) error(404, "Post not found");
	return {
		post,
		more: posts.filter((p) => p.slug !== post.slug).slice(0, 2).map(({ html, ...p }) => p)
	};
};
export { entries, load, prerender };

//# sourceMappingURL=_page.server.ts.js.map