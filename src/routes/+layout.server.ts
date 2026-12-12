import { archive, profile } from '#lib/server/content.ts';

export const load = () => ({
	profile,
	archive: archive.map(({ year, cover }) => ({ year, cover })),
	updated: __UPDATED__
});
