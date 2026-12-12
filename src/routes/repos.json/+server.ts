// Public repos that don't have a project file yet, for "Fresh on GitHub" on /projects.
// Loaded in the browser so the prerendered page never waits on GitHub.
import { json } from '@sveltejs/kit';
import { getRepos } from '#lib/server/github.ts';
import { projects } from '#lib/server/content.ts';

export const GET = async () => {
	const known = new Set(projects.filter((p) => p.github).map((p) => p.github!.toLowerCase()));
	const yearAgo = Date.now() - 365 * 864e5;
	const repos = (await getRepos())
		.filter((r) => !known.has(r.fullName.toLowerCase()) && r.description && new Date(r.pushedAt).getTime() > yearAgo)
		.slice(0, 9);
	return json(repos, { headers: { 'cache-control': 'public, max-age=300, stale-while-revalidate=3600' } });
};
