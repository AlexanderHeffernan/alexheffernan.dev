<script lang="ts">
	import Seo from '#lib/Seo.svelte';
	import CopyLink from '#lib/CopyLink.svelte';
	import Icon from '#lib/Icon.svelte';
	import { formatDate } from '#lib/reveal.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const p = $derived(data.project);
	const url = $derived(`https://alexheffernan.dev/projects/${p.slug}`);
</script>

<Seo
	title={`${p.title}: ${p.tagline}`}
	description={p.description}
	image={`/og/projects/${p.slug}.png`}
	type="article"
	jsonld={[
		{
			'@type': /game/i.test(p.kind) ? 'VideoGame' : /app|cli|crate|library/i.test(p.kind) ? 'SoftwareApplication' : 'CreativeWork',
			name: p.title,
			description: p.description,
			url,
			dateCreated: p.date,
			author: { '@id': 'https://alexheffernan.dev/#alex', '@type': 'Person', name: 'Alexander Heffernan' },
			...(p.links.repo ? { codeRepository: p.links.repo } : {}),
			...(p.links.site ? { sameAs: p.links.site } : {}),
			keywords: p.stack.join(', ')
		},
		{
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Projects', item: 'https://alexheffernan.dev/projects' },
				{ '@type': 'ListItem', position: 2, name: p.title, item: url }
			]
		}
	]}
/>

<article class="wrap page" style="--tone: {p.accent ?? 'var(--accent)'}">
	<a class="back" href="/projects"><Icon name="back" size={16} /> All projects</a>
	<header>
		<div class="meta">
			<span class="status {p.status}">{p.status.replace('-', ' ')}</span>
			<span>{p.kind}</span>
			<span>{formatDate(p.date)}</span>
		</div>
		<h1>{p.title}</h1>
		<p class="tagline">{p.tagline}</p>
		<div class="cta">
			{#if p.links.site}<a class="button primary" href={p.links.site} rel="noopener">Visit <Icon name="external" /></a>{/if}
			{#if p.links.repo}<a class="button ghost" href={p.links.repo} rel="noopener"><Icon name="github" /> Source</a>{/if}
			{#if p.links.writing}<a class="button ghost" href={p.links.writing}>Read the write-up</a>{/if}
			{#key p.slug}<CopyLink />{/key}
		</div>
	</header>

	{#if p.metrics}
		<dl class="metrics">
			{#each p.metrics as m}<div><dd>{m.value}</dd><dt>{m.label}</dt></div>{/each}
		</dl>
	{/if}

	{#if p.cover}
		<figure class="cover"><img src={p.cover} alt="{p.title} preview" width="1440" height="900" /></figure>
	{/if}

	<div class="layout">
		<div class="prose">{@html p.html}</div>
		<aside>
			<h2>Built with</h2>
			<ul class="chips">{#each p.stack as s}<li class="chip">{s}</li>{/each}</ul>
		</aside>
	</div>

	<a class="next card" href="/projects/{data.next.slug}">
		<span>Next project</span>
		<strong>{data.next.title}</strong>
		<p>{data.next.tagline}</p>
		<Icon name="arrow" size={22} />
	</a>
</article>

<style>
	.page { padding-top: clamp(48px, 8vw, 96px); max-width: 1000px; }
	.back { display: inline-flex; align-items: center; gap: 6px; margin-bottom: 36px; color: var(--muted); text-decoration: none; font-size: 0.92rem; }
	.back:hover { color: var(--text); }
	.meta { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; font: 0.8rem var(--mono); color: var(--faint); }
	h1 { font-size: clamp(2.4rem, 8vw, 5.6rem); margin: 20px 0 14px; letter-spacing: -0.05em; overflow-wrap: anywhere; }
	.tagline { font-size: clamp(1.2rem, 2.4vw, 1.5rem); color: var(--muted); margin: 0 0 30px; max-width: 30em; }
	.cta { display: flex; flex-wrap: wrap; gap: 10px; }
	.button.primary { background: var(--tone); }
	.metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; margin: 48px 0 0; background: var(--line); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; }
	.metrics div { padding: 24px; background: var(--page); }
	.metrics dd { margin: 0; font: 800 clamp(1.8rem, 3.4vw, 2.6rem)/1 var(--display); letter-spacing: -0.04em; color: var(--tone); }
	.metrics dt { margin-top: 8px; color: var(--muted); font-size: 0.88rem; }
	.cover { margin: 48px 0 0; border-radius: var(--radius); overflow: hidden; border: 1px solid var(--line); box-shadow: 0 40px 100px -40px color-mix(in srgb, var(--tone) 40%, transparent); }
	.cover img { display: block; width: 100%; max-height: 620px; object-fit: cover; }
	.layout { display: grid; grid-template-columns: 1fr 220px; gap: 56px; margin-top: 56px; }
	aside h2 { font: 600 0.76rem var(--mono); letter-spacing: 0.1em; text-transform: uppercase; color: var(--faint); margin-bottom: 14px; }
	aside { position: sticky; top: 100px; align-self: start; }
	.next { display: grid; gap: 6px; margin-top: 80px; padding: 28px 30px; text-decoration: none; position: relative; transition: border-color 300ms; }
	.next:hover { border-color: rgb(var(--accent-rgb) / 0.5); }
	.next span { font: 0.76rem var(--mono); color: var(--faint); text-transform: uppercase; letter-spacing: 0.1em; }
	.next strong { font: 750 1.8rem var(--display); letter-spacing: -0.03em; }
	.next p { margin: 0; color: var(--muted); }
	.next :global(svg) { position: absolute; right: 30px; top: 50%; transform: translateY(-50%); color: var(--accent); }
	@media (max-width: 800px) {
		.layout { grid-template-columns: 1fr; gap: 32px; }
		aside { position: static; }
		.metrics { grid-template-columns: repeat(2, 1fr); }
	}
</style>
