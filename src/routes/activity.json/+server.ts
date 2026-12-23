// Live GitHub activity for the hero ticker. The home page is prerendered, so it
// fetches this after load and stays fast even when GitHub is slow.
import { json } from '@sveltejs/kit';
import { getContributions, getLanguages, getRecentPushes } from '#lib/server/github.ts';

export const GET = async () => {
	const [contributions, pushes, languages] = await Promise.all([getContributions(), getRecentPushes(), getLanguages()]);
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
