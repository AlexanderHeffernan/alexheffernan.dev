<script lang="ts">
	import Seo from '#lib/Seo.svelte';
	import Icon from '#lib/Icon.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<Seo title="Previous portfolios" description="Static snapshots of Alex Heffernan's earlier personal websites, kept for nostalgia." />

<section class="wrap page">
	<a class="back" href="/"><Icon name="back" size={16} /> Home</a>
	<p class="eyebrow">Archive</p>
	<h1>Previous <em>portfolios.</em></h1>
	<p class="lede">Every version of this site went stale for the same reason: updating it was a chore. They're frozen here exactly as they were, for nostalgia's sake.</p>

	<div class="sites">
		{#each data.archive as site, i}
			<a class="site card" href={site.path} data-reveal style="--delay: {i * 90}ms">
				<div class="shot"><img src={site.cover} alt="The {site.year} version of alexheffernan.dev" loading="lazy" width="1200" height="750" /></div>
				<div class="body">
					<span class="year">{site.year}</span>
					<h2>{site.title}</h2>
					<p>{site.note}</p>
					<ul class="chips">{#each site.stack as s}<li class="chip">{s}</li>{/each}</ul>
					<span class="visit">Visit the {site.year} site <Icon name="arrow" size={16} /></span>
				</div>
			</a>
		{/each}
	</div>
</section>

<style>
	.page { padding-top: clamp(48px, 8vw, 96px); }
	.back { display: flex; width: fit-content; align-items: center; gap: 6px; margin-bottom: 32px; color: var(--muted); text-decoration: none; font-size: 0.92rem; }
	.back:hover { color: var(--text); }
	h1 { font-size: clamp(2.8rem, 6vw, 4.8rem); margin: 18px 0 20px; letter-spacing: -0.045em; }
	.lede { max-width: 38em; margin: 0 0 56px; color: var(--muted); font-size: 1.12rem; }
	.sites { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
	.site { display: flex; flex-direction: column; overflow: hidden; text-decoration: none; transition: transform 300ms cubic-bezier(.2,.7,.2,1), border-color 300ms; }
	.site:hover { transform: translateY(-4px) rotate(-0.4deg); border-color: rgb(var(--accent-rgb) / 0.45); }
	.shot { aspect-ratio: 16 / 10; overflow: hidden; border-bottom: 1px solid var(--line); }
	.shot img { width: 100%; height: 100%; object-fit: cover; object-position: top; filter: saturate(0.85); transition: filter 400ms, transform 700ms; }
	.site:hover .shot img { filter: none; transform: scale(1.03); }
	.body { padding: 24px 26px 28px; }
	.year { font: 600 0.8rem var(--mono); color: var(--accent); }
	h2 { font-size: 1.7rem; margin: 10px 0; letter-spacing: -0.03em; }
	.body p { color: var(--muted); margin: 0 0 18px; }
	.visit { display: inline-flex; align-items: center; gap: 8px; margin-top: 20px; font-weight: 600; color: var(--accent); }
	@media (max-width: 760px) { .sites { grid-template-columns: 1fr; } }
</style>
