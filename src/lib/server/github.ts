// Live GitHub data. Works without a token from public data. Set GITHUB_TOKEN to raise the
// REST rate limit, and give it read access to Alex's private repos so their languages count too. Results are cached in memory
// and refreshed in the background, so a slow or failing GitHub never blocks a page.

export const GITHUB_USER = 'AlexanderHeffernan';
const TIME_ZONE = 'Pacific/Auckland';

export type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type Contributions = { total: number; streak: number; lastWeek: number; today: number };

export type Push = { repo: string; fullName: string; message: string; url: string; at: string };
export type Repo = {
	name: string;
	fullName: string;
	description: string | null;
	homepage: string | null;
	language: string | null;
	stars: number;
	pushedAt: string;
	createdAt: string;
	url: string;
};

type Entry<T> = { value: T | null; at: number; pending?: Promise<void> };
const cache = new Map<string, Entry<unknown>>();

/** Returns the cached value at once and refreshes it in the background when stale. */
async function cached<T>(key: string, ttlMs: number, load: () => Promise<T>, fallback: T): Promise<T> {
	let entry = cache.get(key) as Entry<T> | undefined;
	if (!entry) {
		entry = { value: null, at: 0 };
		cache.set(key, entry);
	}
	const refresh = () =>
		(entry!.pending ??= load()
			.then((value) => {
				entry!.value = value;
				entry!.at = Date.now();
			})
			.catch((error) => console.error(`[github] ${key} failed:`, error.message))
			.finally(() => (entry!.pending = undefined)));

	if (entry.value === null) {
		// First request: wait, but never longer than a few seconds.
		await Promise.race([refresh(), new Promise((r) => setTimeout(r, 4000))]);
	} else if (Date.now() - entry.at > ttlMs) {
		void refresh();
	}
	return entry.value ?? fallback;
}

const headers = () => ({
	'User-Agent': 'alexheffernan.dev',
	Accept: 'application/vnd.github+json',
	...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {})
});

async function json<T>(url: string): Promise<T> {
	const res = await fetch(url, { headers: headers(), signal: AbortSignal.timeout(8000) });
	if (!res.ok) throw new Error(`${url} → ${res.status}`);
	return res.json() as Promise<T>;
}

export const todayInNZ = () => new Date().toLocaleDateString('en-CA', { timeZone: TIME_ZONE });

/** Parses GitHub's public contribution calendar into days, oldest first. */
export function parseCalendar(html: string): Day[] {
	const counts = new Map<string, number>();
	for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
		const n = m[2].match(/^(\d+|No) contributions?/);
		if (n) counts.set(m[1], n[1] === 'No' ? 0 : Number(n[1]));
	}
	const days: Day[] = [];
	for (const m of html.matchAll(/<td[^>]*?data-date="(\d{4}-\d{2}-\d{2})"[^>]*?>/g)) {
		const id = m[0].match(/id="([^"]+)"/)?.[1] ?? '';
		const level = Number(m[0].match(/data-level="(\d)"/)?.[1] ?? 0) as Day['level'];
		days.push({ date: m[1], count: counts.get(id) ?? (level ? 1 : 0), level });
	}
	return days.sort((a, b) => a.date.localeCompare(b.date));
}

/** Streak is consecutive active days ending today, or yesterday if today has nothing yet. */
export function summarise(days: Day[], today: string): Contributions {
	const upToToday = days.filter((d) => d.date <= today);
	let i = upToToday.length - 1;
	if (i >= 0 && upToToday[i].date === today && upToToday[i].count === 0) i--;
	let streak = 0;
	while (i >= 0 && upToToday[i].count > 0) {
		streak++;
		i--;
	}
	return {
		total: upToToday.reduce((s, d) => s + d.count, 0),
		streak,
		lastWeek: upToToday.slice(-7).reduce((s, d) => s + d.count, 0),
		today: upToToday.at(-1)?.date === today ? upToToday.at(-1)!.count : 0
	};
}

/** Contribution counts, including private work if Alex's profile shows it. No repo names. */
export function getContributions() {
	return cached(
		'contributions',
		15 * 60_000,
		async () => {
			const res = await fetch(`https://github.com/users/${GITHUB_USER}/contributions`, {
				headers: { 'User-Agent': 'alexheffernan.dev' },
				signal: AbortSignal.timeout(8000)
			});
			if (!res.ok) throw new Error(`contributions → ${res.status}`);
			const days = parseCalendar(await res.text());
			if (days.length < 300) throw new Error(`calendar had only ${days.length} days`);
			return summarise(days, todayInNZ());
		},
		null as Contributions | null
	);
}

type Event = {
	type: string;
	public: boolean;
	created_at: string;
	repo: { name: string };
	payload: { head?: string; ref?: string };
};

/** Latest public pushes with their head commit message. Private work never appears. */
export function getRecentPushes() {
	return cached(
		'pushes',
		10 * 60_000,
		async () => {
			const events = await json<Event[]>(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=60`);
			const seen = new Set<string>();
			const pushes = events
				.filter((e) => e.type === 'PushEvent' && e.public && e.payload.head)
				.filter((e) => !seen.has(e.repo.name) && seen.add(e.repo.name))
				.slice(0, 8);
			const withMessages = await Promise.all(
				pushes.map(async (e): Promise<Push> => {
					const url = `https://github.com/${e.repo.name}/commit/${e.payload.head}`;
					let message = 'Pushed new work';
					try {
						const c = await json<{ commit: { message: string } }>(
							`https://api.github.com/repos/${e.repo.name}/commits/${e.payload.head}`
						);
						message = c.commit.message.split('\n')[0];
					} catch {
						// Keep the generic message; the link still works.
					}
					return { repo: e.repo.name.split('/')[1], fullName: e.repo.name, message, url, at: e.created_at };
				})
			);
			// Merge commits say nothing about the work, so skip them.
			return withMessages.filter((p) => !/^Merge (branch|pull request|remote)/.test(p.message)).slice(0, 5);
		},
		[] as Push[]
	);
}

type ApiRepo = {
	name: string;
	full_name: string;
	description: string | null;
	homepage: string | null;
	language: string | null;
	stargazers_count: number;
	pushed_at: string;
	created_at: string;
	html_url: string;
	fork: boolean;
	archived: boolean;
};

/** Public, non-fork repos, most recently pushed first. */
export function getRepos() {
	return cached(
		'repos',
		60 * 60_000,
		async () => {
			const repos = await json<ApiRepo[]>(
				`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed&type=owner`
			);
			return repos
				.filter((r) => !r.fork && r.name !== GITHUB_USER)
				.map(
					(r): Repo => ({
						name: r.name,
						fullName: r.full_name,
						description: r.description,
						homepage: r.homepage || null,
						language: r.language,
						stars: r.stargazers_count,
						pushedAt: r.pushed_at,
						createdAt: r.created_at,
						url: r.html_url
					})
				);
		},
		[] as Repo[]
	);
}

export type Language = { name: string; percent: number; color: string | null };

// GitHub's own colours for the languages Alex uses most, for when the REST API leaves them out.
const COLORS: Record<string, string> = {
	TypeScript: '#3178c6', JavaScript: '#f1e05a', Swift: '#F05138', Svelte: '#ff3e00', Rust: '#dea584',
	'C#': '#178600', Python: '#3572A5', CSS: '#663399', HTML: '#e34c26', Vue: '#41b883', Go: '#00ADD8', Shell: '#89e051'
};

type LanguageEdges = { totalSize: number; edges: { size: number; node: { name: string; color: string | null } }[] };

/**
 * What Alex has been writing this week, as percentages. Each repo he committed to counts by its
 * language mix, weighted by his commits there. With a GITHUB_TOKEN that can read his private repos,
 * private work counts too; only language names and percentages ever leave the server.
 */
export function getLanguages() {
	return cached(
		'languages',
		60 * 60_000,
		async () => {
			const weights = new Map<string, { size: number; color: string | null }>();
			const add = (langs: LanguageEdges, weight: number) => {
				for (const { size, node } of langs.edges) {
					const entry = weights.get(node.name) ?? { size: 0, color: node.color };
					entry.size += (size / Math.max(1, langs.totalSize)) * weight;
					weights.set(node.name, entry);
				}
			};

			if (process.env.GITHUB_TOKEN) {
				const from = new Date(Date.now() - 7 * 864e5).toISOString();
				const res = await fetch('https://api.github.com/graphql', {
					method: 'POST',
					headers: { ...headers(), 'Content-Type': 'application/json' },
					signal: AbortSignal.timeout(8000),
					body: JSON.stringify({
						query: `query($login: String!, $from: DateTime!) { user(login: $login) { contributionsCollection(from: $from) {
							commitContributionsByRepository(maxRepositories: 50) {
								contributions { totalCount }
								repository { languages(first: 8, orderBy: { field: SIZE, direction: DESC }) { totalSize edges { size node { name color } } } }
							} } } }`,
						variables: { login: GITHUB_USER, from }
					})
				});
				if (!res.ok) throw new Error(`graphql → ${res.status}`);
				const data = await res.json();
				for (const r of data.data?.user?.contributionsCollection?.commitContributionsByRepository ?? []) {
					add(r.repository.languages, r.contributions.totalCount);
				}
			} else {
				// Without a token only public repos are visible: weight each repo pushed this week equally.
				const weekAgo = Date.now() - 7 * 864e5;
				const recent = (await getRepos()).filter((r) => new Date(r.pushedAt).getTime() > weekAgo).slice(0, 8);
				await Promise.all(
					recent.map(async (r) => {
						const bytes = await json<Record<string, number>>(`https://api.github.com/repos/${r.fullName}/languages`);
						const totalSize = Object.values(bytes).reduce((a, b) => a + b, 0);
						add({ totalSize, edges: Object.entries(bytes).map(([name, size]) => ({ size, node: { name, color: COLORS[name] ?? null } })) }, 1);
					})
				);
			}

			const total = [...weights.values()].reduce((a, b) => a + b.size, 0);
			if (!total) return [];
			const top = [...weights].sort((a, b) => b[1].size - a[1].size).slice(0, 3);
			return top
				.map(([name, { size, color }]) => ({ name, percent: Math.round((size / total) * 100), color }))
				.filter((l) => l.percent > 0);
		},
		[] as Language[]
	);
}
