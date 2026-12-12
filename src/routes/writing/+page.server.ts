import { posts } from '#lib/server/content.ts';

export const prerender = true;
export const load = () => ({ posts: posts.map(({ html, ...p }) => p) });
