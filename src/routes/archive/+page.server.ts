import { archive } from '#lib/server/content.ts';

export const prerender = true;
export const load = () => ({ archive });
