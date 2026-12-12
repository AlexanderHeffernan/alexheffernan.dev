import { error } from '@sveltejs/kit';
import { postBySlug, posts } from '#lib/server/content.ts';

export const prerender = true;
export const entries = () => posts.map((p) => ({ slug: p.slug }));

export const load = ({ params }) => {
	const post = postBySlug(params.slug);
	if (!post) error(404, 'Post not found');
	const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2).map(({ html, ...p }) => p);
	return { post, more };
};
