import { archive, profile } from '#lib/server/content.ts';

export const load = () => ({
	profile,
	archive: archive.map(({ year, title, path, cover }) => ({ year, title, path, cover })),
	updated: __UPDATED__
});
