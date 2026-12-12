<script lang="ts">
	import Cover from '#lib/Cover.svelte';
	import type { Project } from '#lib/server/content.ts';

	let { p, eager = false }: { p: Omit<Project, 'html'>; eager?: boolean } = $props();

	const glow = (e: PointerEvent) => {
		const el = e.currentTarget as HTMLElement;
		const r = el.getBoundingClientRect();
		el.style.setProperty('--x', `${e.clientX - r.left}px`);
		el.style.setProperty('--y', `${e.clientY - r.top}px`);
	};
</script>

<a class="project card" href="/projects/{p.slug}" style="--tone: {p.accent ?? 'var(--accent)'}" onpointermove={glow}>
	<div class="shot">
		<Cover title={p.title} slug={p.slug} kind={p.kind} accent={p.accent} src={p.cover} {eager} />
		{#if p.icon}
			<div class="art {p.slug}"><img src={p.icon} alt="" width="128" height="128" loading={eager ? 'eager' : 'lazy'} /></div>
		{/if}
	</div>
	<div class="body">
		<div class="meta">
			<span class="status {p.status}">{p.status.replace('-', ' ')}</span>
			<span class="kind">{p.kind.split(' · ')[0]}</span>
		</div>
		<h3>{p.title}</h3>
		<p>{p.tagline}</p>
	</div>
</a>

<style>
	.project {
		display: flex; flex-direction: column; height: 100%; overflow: hidden; text-decoration: none;
		transition: transform 300ms cubic-bezier(.2,.7,.2,1), border-color 300ms, box-shadow 300ms;
	}
	.project::before {
		content: ''; position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: 0; transition: opacity 300ms;
		background: radial-gradient(380px circle at var(--x, 50%) var(--y, 50%), color-mix(in srgb, var(--tone) 16%, transparent), transparent 60%);
	}
	.project:hover::before { opacity: 1; }
	.project:hover {
		transform: translateY(-4px);
		border-color: color-mix(in srgb, var(--tone) 50%, var(--line));
		box-shadow: 0 24px 60px -28px color-mix(in srgb, var(--tone) 60%, transparent);
	}
	.shot { position: relative; aspect-ratio: 16 / 10; overflow: hidden; border-bottom: 1px solid var(--line); background: var(--raised-2); }
	.art { position: absolute; inset: 0; display: grid; place-items: center; background: var(--tone); transition: opacity 330ms, transform 450ms; }
	.art img { width: 28%; border-radius: 24%; box-shadow: 0 14px 25px -8px #08021580, 0 2px 4px #0003; }
	@supports (animation-timeline: view()) {
		.project { view-timeline: --card; }
		.art img { animation: float linear both; animation-timeline: --card; }
	}
	@keyframes float { from { translate: 0 -18%; } to { translate: 0 18%; } }
	.lastpeek { background: radial-gradient(circle at 28% 10%,#fff4c8,transparent 53%),linear-gradient(145deg,#ffb893,#ff5c54); }
	.lastpeek img { rotate: -8deg; }
	.rashun { background: repeating-radial-gradient(circle,transparent 0 9%,#d7c4ff29 9.2% 9.6%,transparent 9.8% 14%),linear-gradient(120deg,#342578,#9362fa 60%,#59cded); }
	.stoke { background: linear-gradient(145deg,#0e372c,#31cb70); }
	.stoke::before { content: ''; position: absolute; inset: -25%; background: radial-gradient(closest-side,#baffac50 85%,transparent 90%) 0 0/22px 22px; mask-image: linear-gradient(25deg,transparent 15%,black 55%,transparent 90%); rotate: -12deg; }
	.stoke img { rotate: 7deg; }
	.project:is(:hover,:focus-visible) .art { transform: scale(1.1); opacity: 0; }
	.shot :global(img), .shot :global(svg) { transition: transform 700ms cubic-bezier(.2,.7,.2,1); }
	.project:hover .shot :global(img), .project:hover .shot :global(svg) { transform: scale(1.04); }
	.body { padding: 18px 20px 22px; }
	.meta { display: flex; justify-content: space-between; gap: 12px; }
	.kind { font: 0.74rem var(--mono); color: var(--faint); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	h3 { font-size: 1.4rem; margin: 12px 0 6px; }
	p { margin: 0; color: var(--muted); font-size: 0.95rem; }
</style>
