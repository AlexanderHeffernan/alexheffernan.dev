// Live GitHub activity for the hero ticker. The home page is prerendered, so it
// fetches this after load and stays fast even when GitHub is slow.
import { json } from '@sveltejs/kit';
import { getContributions, getRecentPushes, getRepos } from '#lib/server/github.ts';

export const GET = async () => {
	const [contributions, pushes, repos] = await Promise.all([getContributions(), getRecentPushes(), getRepos()]);

	// Languages of the public repos pushed to this week, as rounded percentages.
	const weekAgo = Date.now() - 7 * 864e5;
	const counts = new Map<string, number>();
	for (const r of repos) {
		if (r.language && new Date(r.pushedAt).getTime() > weekAgo) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
	}
	const total = [...counts.values()].reduce((a, b) => a + b, 0);
	const languages = [...counts]
		.sort((a, b) => b[1] - a[1])
		.slice(0, 3)
		.map(([name, n]) => ({ name, percent: Math.round((n / total) * 100) }));

	const push = pushes[0];
	return json(
		{
			today: contributions?.today ?? null,
			week: contributions?.lastWeek ?? null,
			streak: contributions?.streak ?? null,
			lastCommit: push ? { message: push.message, repo: push.repo, url: push.url, at: push.at } : null,
			languages
		},
		{ headers: { 'cache-control': 'public, max-age=300, stale-while-revalidate=3600' } }
	);
};
