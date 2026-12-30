// Live GitHub activity from /activity.json, fetched once per page and shared.
export type Activity = {
	today: number | null;
	week: number | null;
	streak: number | null;
	lastCommit: { message: string; repo: string; repoUrl: string; url: string; at: string } | null;
	languages: { name: string; percent: number; color: string | null }[];
};

let pending: Promise<Activity | null> | undefined;
export const getActivity = () =>
	(pending ??= fetch('/activity.json')
		.then((r) => (r.ok ? (r.json() as Promise<Activity>) : null))
		.catch(() => null));
