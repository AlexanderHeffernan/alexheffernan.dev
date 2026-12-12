<script lang="ts">
	import Seo from '#lib/Seo.svelte';
	import PostCard from '#lib/PostCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<Seo
	title="Writing"
	description="Alex Heffernan on building with AI agents, shipping products people use, and the small decisions that make software feel good."
	jsonld={[
		{
			'@type': 'Blog',
			name: 'Alex Heffernan: Writing',
			url: 'https://alexheffernan.dev/writing',
			author: { '@id': 'https://alexheffernan.dev/#alex', '@type': 'Person', name: 'Alexander Heffernan' },
			blogPost: data.posts.map((p) => ({
				'@type': 'BlogPosting',
				headline: p.title,
				datePublished: p.date,
				url: `https://alexheffernan.dev/writing/${p.slug}`
			}))
		}
	]}
/>

<section class="wrap page">
	<p class="eyebrow">Writing</p>
	<h1>Notes from <em>building.</em></h1>
	<p class="lede">
		Short posts on building with AI, shipping software and what I'm trying out.
	</p>

	<ul class="grid">
		{#each data.posts as post}<li><PostCard {post} /></li>{/each}
	</ul>
</section>

<style>
	.page { padding-top: clamp(48px, 8vw, 96px); }
	h1 { font-size: clamp(2.8rem, 6vw, 4.8rem); margin: 18px 0 20px; letter-spacing: -0.045em; }
	.lede { color: var(--muted); font-size: 1.12rem; margin: 0 0 40px; }
	.grid { list-style: none; margin: 0; padding: 0; border-bottom: 1px solid var(--line-strong); }
</style>
