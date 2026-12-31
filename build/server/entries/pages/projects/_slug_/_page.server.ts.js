import { t as error } from "../../../../chunks/exports.js";
import { n as featured, o as projectBySlug } from "../../../../chunks/content.js";
// src/routes/projects/[slug]/+page.server.ts
var prerender = true;
var entries = () => featured.map((p) => ({ slug: p.slug }));
var load = ({ params }) => {
	const project = projectBySlug(params.slug);
	if (!project) error(404, "Project not found");
	const next = featured[(featured.indexOf(project) + 1) % featured.length];
	return {
		project,
		contents: [...project.html.matchAll(/<h2 id="([^"]+)"><a[^>]*>(.*?)<\/a><\/h2>/g)].map(([, id, title]) => ({
			id,
			title
		})),
		next: {
			slug: next.slug,
			title: next.title,
			tagline: next.tagline,
			icon: next.icon,
			accent: next.accent,
			poster: next.cover ?? next.motion?.replace(/\.mp4$/, ".webp")
		}
	};
};
export { entries, load, prerender };

//# sourceMappingURL=_page.server.ts.js.map