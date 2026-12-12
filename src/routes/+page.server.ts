import { featured, posts, profile } from '#lib/server/content.ts';

// Content only changes on deploy, so the home page is plain HTML. Live GitHub
// activity loads in the browser from /activity.json.
export const prerender = true;

export const load = () => ({
	profile,
	projects: featured.map(({ html, metrics, ...p }) => p),
	posts: posts.map(({ html, ...p }) => p)
});
