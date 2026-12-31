import { r as json$1 } from "../../../chunks/exports.js";
import { s as projects } from "../../../chunks/content.js";
// src/lib/server/github.ts
var GITHUB_USER = "AlexanderHeffernan";
var TIME_ZONE = "Pacific/Auckland";
var cache = /* @__PURE__ */ new Map();
/** Returns the cached value at once and refreshes it in the background when stale. */
async function cached(key, ttlMs, load, fallback) {
	let entry = cache.get(key);
	if (!entry) {
		entry = {
			value: null,
			at: 0
		};
		cache.set(key, entry);
	}
	const refresh = () => entry.pending ??= load().then((value) => {
		entry.value = value;
		entry.at = Date.now();
	}).catch((error) => console.error(`[github] ${key} failed:`, error.message)).finally(() => entry.pending = void 0);
	if (entry.value === null) await Promise.race([refresh(), new Promise((r) => setTimeout(r, 4e3))]);
	else if (Date.now() - entry.at > ttlMs) refresh();
	return entry.value ?? fallback;
}
var headers = () => ({
	"User-Agent": "alexheffernan.dev",
	Accept: "application/vnd.github+json",
	...process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}
});
async function json(url) {
	const res = await fetch(url, {
		headers: headers(),
		signal: AbortSignal.timeout(8e3)
	});
	if (!res.ok) throw new Error(`${url} → ${res.status}`);
	return res.json();
}
var todayInNZ = () => (/* @__PURE__ */ new Date()).toLocaleDateString("en-CA", { timeZone: TIME_ZONE });
/** Parses GitHub's public contribution calendar into days, oldest first. */
function parseCalendar(html) {
	const counts = /* @__PURE__ */ new Map();
	for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
		const n = m[2].match(/^(\d+|No) contributions?/);
		if (n) counts.set(m[1], n[1] === "No" ? 0 : Number(n[1]));
	}
	const days = [];
	for (const m of html.matchAll(/<td[^>]*?data-date="(\d{4}-\d{2}-\d{2})"[^>]*?>/g)) {
		const id = m[0].match(/id="([^"]+)"/)?.[1] ?? "";
		const level = Number(m[0].match(/data-level="(\d)"/)?.[1] ?? 0);
		days.push({
			date: m[1],
			count: counts.get(id) ?? (level ? 1 : 0),
			level
		});
	}
	return days.sort((a, b) => a.date.localeCompare(b.date));
}
/** Streak is consecutive active days ending today, or yesterday if today has nothing yet. */
function summarise(days, today) {
	const upToToday = days.filter((d) => d.date <= today);
	let i = upToToday.length - 1;
	if (i >= 0 && upToToday[i].date === today && upToToday[i].count === 0) i--;
	let streak = 0;
	while (i >= 0 && upToToday[i].count > 0) {
		streak++;
		i--;
	}
	return {
		streak,
		lastWeek: upToToday.slice(-7).reduce((s, d) => s + d.count, 0),
		today: upToToday.at(-1)?.date === today ? upToToday.at(-1).count : 0
	};
}
/** Contribution counts, including private work if Alex's profile shows it. No repo names. */
function getContributions() {
	return cached("contributions", 9e5, async () => {
		const res = await fetch(`https://github.com/users/${GITHUB_USER}/contributions`, {
			headers: { "User-Agent": "alexheffernan.dev" },
			signal: AbortSignal.timeout(8e3)
		});
		if (!res.ok) throw new Error(`contributions → ${res.status}`);
		const days = parseCalendar(await res.text());
		if (days.length < 300) throw new Error(`calendar had only ${days.length} days`);
		return summarise(days, todayInNZ());
	}, null);
}
/** Latest public pushes with their head commit message. Private work never appears. */
function getRecentPushes() {
	return cached("pushes", 6e5, async () => {
		const events = await json(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=60`);
		const seen = /* @__PURE__ */ new Set();
		const pushes = events.filter((e) => e.type === "PushEvent" && e.public && e.payload.head).filter((e) => !seen.has(e.repo.name) && seen.add(e.repo.name)).slice(0, 8);
		return (await Promise.all(pushes.map(async (e) => {
			const url = `https://github.com/${e.repo.name}/commit/${e.payload.head}`;
			let message = "Pushed new work";
			try {
				message = (await json(`https://api.github.com/repos/${e.repo.name}/commits/${e.payload.head}`)).commit.message.split("\n")[0];
			} catch {}
			return {
				repo: e.repo.name.split("/")[1],
				fullName: e.repo.name,
				message,
				url,
				at: e.created_at
			};
		}))).filter((p) => !/^Merge (branch|pull request|remote)/.test(p.message)).slice(0, 5);
	}, []);
}
/** Public, non-fork repos, most recently pushed first. */
function getRepos() {
	return cached("repos", 36e5, async () => {
		return (await json(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed&type=owner`)).filter((r) => !r.fork && r.name !== GITHUB_USER).map((r) => ({
			fullName: r.full_name,
			pushedAt: r.pushed_at
		}));
	}, []);
}
var COLORS = {
	TypeScript: "#3178c6",
	JavaScript: "#f1e05a",
	Swift: "#F05138",
	Svelte: "#ff3e00",
	Rust: "#dea584",
	"C#": "#178600",
	Python: "#3572A5",
	CSS: "#663399",
	HTML: "#e34c26",
	Vue: "#41b883",
	Go: "#00ADD8",
	Shell: "#89e051"
};
/**
* What Alex has been writing this week, as percentages. Each repo he committed to counts by its
* language mix, weighted by his commits there. With a GITHUB_TOKEN that can read his private repos,
* private work counts too; only language names and percentages ever leave the server.
*/
function getLanguages() {
	return cached("languages", 36e5, async () => {
		const weights = /* @__PURE__ */ new Map();
		const add = (langs, weight) => {
			for (const { size, node } of langs.edges) {
				const entry = weights.get(node.name) ?? {
					size: 0,
					color: node.color
				};
				entry.size += size / Math.max(1, langs.totalSize) * weight;
				weights.set(node.name, entry);
			}
		};
		if (process.env.GITHUB_TOKEN) {
			const from = (/* @__PURE__ */ new Date(Date.now() - 6048e5)).toISOString();
			const res = await fetch("https://api.github.com/graphql", {
				method: "POST",
				headers: {
					...headers(),
					"Content-Type": "application/json"
				},
				signal: AbortSignal.timeout(8e3),
				body: JSON.stringify({
					query: `query($login: String!, $from: DateTime!) { user(login: $login) { contributionsCollection(from: $from) {
							commitContributionsByRepository(maxRepositories: 50) {
								contributions { totalCount }
								repository { languages(first: 8, orderBy: { field: SIZE, direction: DESC }) { totalSize edges { size node { name color } } } }
							} } } }`,
					variables: {
						login: GITHUB_USER,
						from
					}
				})
			});
			if (!res.ok) throw new Error(`graphql → ${res.status}`);
			const data = await res.json();
			for (const r of data.data?.user?.contributionsCollection?.commitContributionsByRepository ?? []) add(r.repository.languages, r.contributions.totalCount);
		} else {
			const weekAgo = Date.now() - 6048e5;
			const recent = (await getRepos()).filter((r) => new Date(r.pushedAt).getTime() > weekAgo).slice(0, 8);
			await Promise.all(recent.map(async (r) => {
				const bytes = await json(`https://api.github.com/repos/${r.fullName}/languages`);
				const totalSize = Object.values(bytes).reduce((a, b) => a + b, 0);
				add({
					totalSize,
					edges: Object.entries(bytes).map(([name, size]) => ({
						size,
						node: {
							name,
							color: COLORS[name] ?? null
						}
					}))
				}, 1);
			}));
		}
		const total = [...weights.values()].reduce((a, b) => a + b.size, 0);
		if (!total) return [];
		return [...weights].sort((a, b) => b[1].size - a[1].size).slice(0, 3).map(([name, { size, color }]) => ({
			name,
			percent: Math.round(size / total * 100),
			color
		})).filter((l) => l.percent > 0);
	}, []);
}
// src/routes/activity.json/+server.ts
var GET = async () => {
	const [contributions, pushes, languages] = await Promise.all([
		getContributions(),
		getRecentPushes(),
		getLanguages()
	]);
	const push = pushes[0];
	const project = push && projects.find((p) => p.github?.toLowerCase() === push.fullName.toLowerCase());
	return json$1({
		today: contributions?.today ?? null,
		week: contributions?.lastWeek ?? null,
		streak: contributions?.streak ?? null,
		lastCommit: push ? {
			message: push.message,
			repo: project?.title ?? push.repo,
			repoUrl: project ? `/projects/${project.slug}` : `https://github.com/${push.fullName}`,
			url: push.url,
			at: push.at
		} : null,
		languages
	}, { headers: { "cache-control": "public, max-age=300, stale-while-revalidate=3600" } });
};
export { GET };

//# sourceMappingURL=_server.ts.js.map