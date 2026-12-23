// Social cards, rendered once at build time: /og/home.png, /og/projects/<slug>.png, /og/writing/<slug>.png
import { error } from '@sveltejs/kit';
import { existsSync, readFileSync } from 'node:fs';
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

// Artwork is committed as JPEG, because resvg can't read WebP. AGENTS.md has the command that makes one.
const art = (name: string) => {
	const path = `src/lib/server/og/${name}.jpg`;
	return existsSync(path) ? `data:image/jpeg;base64,${readFileSync(path).toString('base64')}` : undefined;
};
const image = (src: string, width: number, height: number, style: Record<string, unknown>): Node => ({
	type: 'img',
	props: { src, width, height, style: { position: 'absolute', objectFit: 'cover', ...style } }
});
type Card = { kicker: string; title: string; sub?: string; tone?: string; picture?: { src: string; height: number }; scene?: string };

// Satori sizes boxes without their padding, so these are 1200x630 minus the padding.
function card({ kicker, title, sub, tone = '#ff8348', picture, scene }: Card) {
	const width = picture ? 540 : scene ? 600 : 1056;
	const size = scene ? 92 : picture ? (title.length > 60 ? 46 : title.length > 36 ? 52 : title.length > 14 ? 64 : 76) : title.length > 60 ? 54 : title.length > 36 ? 64 : 76;
	return h(
		'div',
		{ position: 'relative', width: 1072, height: 502, flexDirection: 'column', justifyContent: 'space-between', padding: 64, background: '#07091a', color: '#f4efe8', fontFamily: 'Body', backgroundImage: `radial-gradient(circle at 85% 10%, ${tone}40, transparent 60%)` },
		...(scene ? [image(scene, 1200, 630, { left: 0, top: 0 })] : []),
		// The picture runs off the right edge, like a window onto the project.
		...(picture ? [image(picture.src, 560, picture.height, { left: 664, top: (630 - picture.height) / 2, borderRadius: 24, border: '1px solid #ffffff2b' })] : []),
		h('div', { position: 'relative', alignItems: 'center', gap: 18 },
			{ type: 'img', props: { src: headshot, width: 64, height: 64, style: { borderRadius: 32 } } },
			h('div', { flexDirection: 'column' },
				h('div', { fontSize: 28, fontWeight: 500 }, scene ? 'alexheffernan.dev' : 'Alex Heffernan'),
				h('div', { fontSize: 22, color: '#a7adb9' }, scene ? profile.location : 'alexheffernan.dev')
			)
		),
		h('div', { position: 'relative', flexDirection: 'column', gap: 18 },
			h('div', { width, fontSize: 21, color: tone, letterSpacing: 2, textTransform: 'uppercase' }, kicker),
			h('div', { width, fontFamily: 'Display', fontSize: size, lineHeight: scene ? 0.95 : 1.04, letterSpacing: size * -0.04 }, title),
			...(sub ? [h('div', { width: scene ? 440 : width, fontSize: 26, color: '#c3c6d2', lineHeight: 1.4, textWrap: 'balance' }, sub)] : [])
		)
	);
}

export const GET = async ({ params }) => {
	const [section, file] = params.path.includes('/') ? params.path.split('/') : ['', params.path];
	const slug = file.replace(/\.png$/, '');
	const src = art(slug);
	let node: Node;
	if (!section && slug === 'home') {
		node = card({ kicker: profile.role, title: profile.name, sub: `${profile.headline.plain} ${profile.headline.accent}`, scene: src });
	} else if (section === 'projects') {
		const p = projects.find((x) => x.slug === slug) ?? error(404);
		node = card({ kicker: p.kind, title: p.title, sub: p.tagline, tone: p.accent, picture: src ? { src, height: 518 } : undefined });
	} else if (section === 'writing') {
		const p = posts.find((x) => x.slug === slug) ?? error(404);
		node = card({ kicker: `${formatDate(p.date)} · ${p.readingMinutes} min read`, title: p.title, picture: src ? { src, height: 315 } : undefined });
	} else error(404);

	const svg = await satori(node as never, { width: 1200, height: 630, fonts });
	const png = new Resvg(svg).render().asPng();
	return new Response(new Uint8Array(png), { headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=86400' } });
};
