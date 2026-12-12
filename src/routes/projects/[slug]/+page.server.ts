import { error } from '@sveltejs/kit';
import { projectBySlug, projects } from '#lib/server/content.ts';

export const prerender = true;
export const entries = () => projects.map((p) => ({ slug: p.slug }));

export const load = ({ params }) => {
	const project = projectBySlug(params.slug);
	if (!project) error(404, 'Project not found');
	const i = projects.indexOf(project);
	const next = projects[(i + 1) % projects.length];
	return { project, next: { slug: next.slug, title: next.title, tagline: next.tagline } };
};
