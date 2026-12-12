<script lang="ts">
	import Seo from '#lib/Seo.svelte';
	import Icon from '#lib/Icon.svelte';
	import ProjectCard from '#lib/ProjectCard.svelte';
	import { relative } from '#lib/reveal.ts';
	import { onMount } from 'svelte';
	import type { Repo } from '#lib/server/github.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let untracked = $state<Repo[]>([]);
	onMount(() => {
		fetch('/repos.json').then((r) => (r.ok ? r.json() : [])).then((r) => (untracked = r)).catch(() => {});
	});

	const filters = ['All', 'Live', 'Open source', 'Apps', 'Games'] as const;
	let filter = $state<(typeof filters)[number]>('All');
	const shown = $derived(
		data.projects.filter((p) => {
			if (filter === 'Live') return p.status === 'live';
			if (filter === 'Open source') return /open source/i.test(p.kind);
			if (filter === 'Apps') return /app|cli/i.test(p.kind);
			if (filter === 'Games') return /game/i.test(p.kind);
			return true;
		})
	);
</script>

<Seo
	title="Projects"
	description="Everything Alex Heffernan has built: production APIs, AI tools, macOS and Windows apps, browser games and open-source libraries."
	jsonld={[
		{
			'@type': 'CollectionPage',
			name: 'Projects by Alex Heffernan',
			hasPart: data.projects.map((p) => ({
				'@type': 'CreativeWork',
				name: p.title,
				description: p.description,
				url: `https://alexheffernan.dev/projects/${p.slug}`
			}))
		}
	]}
/>

<section class="wrap page">
	<p class="eyebrow">Projects</p>
	<h1>Things I've <em>built.</em></h1>
	<p class="lede">Tools, apps and games, newest first. Most are open source.</p>

	<div class="filters" role="group" aria-label="Filter projects">
		{#each filters as f}
			<button aria-pressed={filter === f} onclick={() => (filter = f)}>{f}</button>
		{/each}
	</div>

	<ul class="grid">
		{#each shown as p, i (p.slug)}
			<li><ProjectCard {p} eager={i < 3} /></li>
		{/each}
	</ul>

	{#if untracked.length}
		<div class="fresh">
			<p class="eyebrow">Fresh on GitHub</p>
			<p class="note">Public repos I haven't written up yet. These appear here automatically.</p>
			<div class="repos">
				{#each untracked as r}
					<a class="repo card" href={r.url} rel="noopener">
						<b>{r.name}</b>
						<p>{r.description}</p>
						<span>{r.language ?? 'Code'} · {relative(r.pushedAt)}</span>
					</a>
				{/each}
			</div>
		</div>
	{/if}
</section>

<style>
	.page { padding-top: clamp(48px, 8vw, 96px); }
	h1 { font-size: clamp(2.8rem, 6vw, 4.8rem); margin: 18px 0 20px; letter-spacing: -0.045em; }
	.lede { color: var(--muted); font-size: 1.12rem; margin: 0 0 36px; }
	.filters { display: inline-flex; flex-wrap: wrap; gap: 4px; padding: 4px; border-radius: 999px; background: var(--raised); border: 1px solid var(--line); margin-bottom: 28px; }
	.filters button { padding: 8px 16px; border-radius: 999px; color: var(--muted); font-size: 0.9rem; transition: all 160ms; }
	.filters button:hover { color: var(--text); }
	.filters button[aria-pressed='true'] { background: var(--accent); color: #160904; font-weight: 600; }
	.grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
	.fresh { margin-top: 72px; }
	.note { color: var(--muted); margin: 12px 0 22px; }
	.repos { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
	.repo { display: grid; gap: 8px; padding: 20px; text-decoration: none; }
	.repo:hover { border-color: var(--line-strong); }
	.repo p { margin: 0; color: var(--muted); font-size: 0.92rem; }
	.repo span { font: 0.76rem var(--mono); color: var(--faint); }
	@media (max-width: 980px) {
		.grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
		.repos { grid-template-columns: 1fr; }
	}
	@media (max-width: 640px) {
		.grid { grid-template-columns: 1fr; }
		.filters { border-radius: 14px; }
		.filters button { padding: 8px 6px; font-size: .8rem; }
	}
</style>
