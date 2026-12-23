import { error } from '@sveltejs/kit';
import { featured, projectBySlug } from '#lib/server/content.ts';

export const prerender = true;
export const entries = () => featured.map((p) => ({ slug: p.slug }));

// Pages follow the order of the home page, so "Next project" walks the same list.
export const load = ({ params }) => {
	const project = projectBySlug(params.slug);
	if (!project) error(404, 'Project not found');
	const next = featured[(featured.indexOf(project) + 1) % featured.length];
	// The write-up's sections, for the contents beside it.
	const contents = [...project.html.matchAll(/<h2 id="([^"]+)"><a[^>]*>(.*?)<\/a><\/h2>/g)].map(([, id, title]) => ({ id, title }));
	return { project, contents, next: { slug: next.slug, title: next.title, tagline: next.tagline, icon: next.icon, accent: next.accent, poster: next.cover ?? next.motion?.replace(/\.mp4$/, '.webp') } };
};
