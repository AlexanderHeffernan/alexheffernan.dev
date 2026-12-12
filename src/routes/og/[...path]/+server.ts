// Social cards, rendered once at build time: /og/home.png, /og/projects/<slug>.png, /og/writing/<slug>.png
import { error } from '@sveltejs/kit';
import { readFileSync } from 'node:fs';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { posts, profile, projects } from '#lib/server/content.ts';
import { formatDate } from '#lib/reveal.ts';

export const prerender = true;
export const entries = () => [
	{ path: 'home.png' },
	...projects.map((p) => ({ path: `projects/${p.slug}.png` })),
	...posts.map((p) => ({ path: `writing/${p.slug}.png` }))
];

const font = (pkg: string, file: string) => readFileSync(`node_modules/@fontsource/${pkg}/files/${file}`);
const fonts = [
	{ name: 'Display', data: font('bricolage-grotesque', 'bricolage-grotesque-latin-800-normal.woff'), weight: 800 as const },
	{ name: 'Body', data: font('geist', 'geist-latin-400-normal.woff'), weight: 400 as const },
	{ name: 'Body', data: font('geist', 'geist-latin-500-normal.woff'), weight: 500 as const }
];
const headshot = `data:image/jpeg;base64,${readFileSync('src/lib/server/headshot-og.jpg').toString('base64')}`;

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
	type,
	props: { style: { display: 'flex', ...style }, children }
});

// Satori sizes boxes without their padding, so these are 1200x630 minus the padding.
function card(kicker: string, title: string, sub: string, tone = '#ff7a45') {
	return h(
		'div',
		{ width: 1056, height: 470, flexDirection: 'column', justifyContent: 'space-between', padding: 72, paddingBottom: 88, background: '#0a0d13', color: '#f4efe8', fontFamily: 'Body', backgroundImage: `radial-gradient(circle at 85% 10%, ${tone}33, transparent 55%)` },
		h('div', { alignItems: 'center', gap: 18 },
			{ type: 'img', props: { src: headshot, width: 64, height: 64, style: { borderRadius: 18 } } },
			h('div', { flexDirection: 'column' },
				h('div', { fontSize: 28, fontWeight: 500 }, 'Alex Heffernan'),
				h('div', { fontSize: 22, color: '#a7adb9' }, 'alexheffernan.dev')
			)
		),
		h('div', { flexDirection: 'column', gap: 20 },
			h('div', { fontSize: 24, color: tone, letterSpacing: 3, textTransform: 'uppercase' }, kicker),
			h('div', { width: 1056, fontFamily: 'Display', fontSize: title.length > 60 ? 54 : title.length > 36 ? 64 : 76, lineHeight: 1.02, letterSpacing: -3 }, title),
			h('div', { width: 1000, fontSize: 28, color: '#a7adb9', lineHeight: 1.35 }, sub.length > 110 ? sub.slice(0, sub.lastIndexOf(' ', 107)) + '…' : sub)
		)
	);
}

export const GET = async ({ params }) => {
	const [section, file] = params.path.includes('/') ? params.path.split('/') : ['', params.path];
	const slug = file.replace(/\.png$/, '');
	let node: Node;
	if (!section && slug === 'home') {
		node = card('AI software engineer · Wellington, NZ', `${profile.headline.plain} ${profile.headline.accent}`, profile.description);
	} else if (section === 'projects') {
		const p = projects.find((x) => x.slug === slug) ?? error(404);
		node = card(p.kind, p.title, p.tagline, p.accent);
	} else if (section === 'writing') {
		const p = posts.find((x) => x.slug === slug) ?? error(404);
		node = card(`${formatDate(p.date)} · ${p.readingMinutes} min read`, p.title, p.description);
	} else error(404);

	const svg = await satori(node as never, { width: 1200, height: 630, fonts });
	const png = new Resvg(svg).render().asPng();
	return new Response(new Uint8Array(png), { headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=86400' } });
};
