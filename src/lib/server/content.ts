// Loads everything under content/ at build time. Content is bundled, so the
// running server never reads the filesystem and a deploy is the only publish step.
import { parse } from 'yaml';
import { Marked } from 'marked';

export type Link = { site?: string; siteLabel?: string; repo?: string; writing?: string };

export type Project = {
	slug: string;
	title: string;
	tagline: string;
	description: string;
	date: string; // YYYY-MM
	status: 'live' | 'beta' | 'alpha' | 'in-progress' | 'archived';
	kind: string;
	featured?: number;
	accent?: string;
	icon?: string;
	motion?: string; // short muted mp4 shown on hover; a .webp poster sits beside it
	media?: { src: string; alt: string; poster?: string; audio?: boolean }[]; // the project page's viewer, in order
	cover?: string;
	github?: string; // owner/repo, used to match live GitHub data
	links: Link;
	stack: string[];
	metrics?: { value: string; label: string }[];
	html: string;
};

export type Post = {
	slug: string;
	title: string;
	description: string;
	date: string; // YYYY-MM-DD
	updated?: string;
	tags: string[];
	cover?: string;
	coverAlt?: string;
	draft?: boolean;
	readingMinutes: number;
	html: string;
};

export type Role = { title: string; start: string; end?: string };
export type Experience = {
	company: string;
	url?: string;
	cover?: string;
	coverAlt?: string;
	logo?: string;
	accent?: string;
	location: string;
	roles: Role[];
	summary: string;
	highlights: string[];
	stack: string[];
};

export type Profile = {
	name: string;
	shortName: string;
	role: string;
	location: string;
	timeZone: string;
	email: string;
	url: string;
	headline: { plain: string; accent: string };
	intro: string;
	description: string;
	links: { github: string; x: string; linkedin: string; resume: string };
	experience: Experience[];
	education: { school: string; degree: string; honours?: string; logo?: string; accent?: string; photo?: string; photoAlt?: string; photoLink?: string; detail: string; start: number; end: number }[];
};

const marked = new Marked({ gfm: true });
marked.use({
	// Wide code blocks scroll sideways, so keyboards need to reach them.
	hooks: { postprocess: (html) => html.replaceAll('<pre>', '<pre tabindex="0">') },
	renderer: {
		// Headings get ids so posts can be deep-linked.
		heading({ tokens, depth }) {
			const text = this.parser.parseInline(tokens);
			const id = text
				.toLowerCase()
				.replace(/<[^>]+>/g, '')
				.replace(/[^a-z0-9]+/g, '-')
				.replace(/^-|-$/g, '');
			return `<h${depth} id="${id}"><a href="#${id}">${text}</a></h${depth}>\n`;
		},
		image({ href, title, text }) {
			const t = title ? ` title="${title}"` : '';
			return `<img src="${href}" alt="${text}"${t} loading="lazy" decoding="async">`;
		},
		link({ href, title, tokens }) {
			const text = this.parser.parseInline(tokens);
			const external = /^https?:\/\//.test(href);
			const t = title ? ` title="${title}"` : '';
			return `<a href="${href}"${t}${external ? ' rel="noopener"' : ''}>${text}</a>`;
		}
	}
});

function split(raw: string) {
	const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
	if (!m) throw new Error('Missing front matter');
	return { data: parse(m[1]) as Record<string, unknown>, body: m[2] };
}

const slugOf = (path: string) => path.split('/').pop()!.replace(/\.md$/, '');
// YAML turns bare dates into Date objects; keep them as strings.
const str = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : v == null ? undefined : String(v));

const projectFiles = import.meta.glob('/content/projects/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const postFiles = import.meta.glob('/content/writing/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const profileFile = import.meta.glob('/content/profile.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const archiveFile = import.meta.glob('/content/archive.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export const profile = parse(Object.values(profileFile)[0]) as Profile;

export const projects: Project[] = Object.entries(projectFiles)
	.map(([path, raw]) => {
		const { data, body } = split(raw);
		return {
			...(data as Omit<Project, 'slug' | 'html'>),
			date: str(data.date)!.slice(0, 7),
			slug: slugOf(path),
			links: (data.links as Link) ?? {},
			stack: (data.stack as string[]) ?? [],
			html: marked.parse(body) as string
		};
	})
	.sort((a, b) => b.date.localeCompare(a.date));

export const featured = projects
	.filter((p) => p.featured)
	.sort((a, b) => a.featured! - b.featured!);

export const posts: Post[] = Object.entries(postFiles)
	.map(([path, raw]) => {
		const { data, body } = split(raw);
		const words = body.split(/\s+/).filter(Boolean).length;
		return {
			...(data as Omit<Post, 'slug' | 'html' | 'readingMinutes'>),
			date: str(data.date)!,
			updated: str(data.updated),
			tags: (data.tags as string[]) ?? [],
			slug: slugOf(path),
			readingMinutes: Math.max(1, Math.round(words / 230)),
			html: marked.parse(body) as string
		};
	})
	.filter((p) => !p.draft)
	.sort((a, b) => b.date.localeCompare(a.date));

export type ArchivedSite = { year: number; title: string; stack: string[]; note: string; path: string; cover: string };
export const archive = parse(Object.values(archiveFile)[0]) as ArchivedSite[];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
