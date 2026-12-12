import { projects } from '#lib/server/content.ts';

export const prerender = true;
export const load = () => ({ projects: projects.map(({ html, ...p }) => p) });
