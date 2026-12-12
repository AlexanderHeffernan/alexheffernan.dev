<script lang="ts">
	import Seo from '#lib/Seo.svelte';
	import CopyLink from '#lib/CopyLink.svelte';
	import Icon from '#lib/Icon.svelte';
	import { formatDate } from '#lib/reveal.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const post = $derived(data.post);
	const url = $derived(`https://alexheffernan.dev/writing/${post.slug}`);
	const share = $derived(`https://x.com/intent/post?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url)}&via=AlexH2035`);

	let progress = $state(0);
	const onScroll = () => {
		const h = document.documentElement;
		progress = Math.min(1, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
	};
</script>

<svelte:window onscroll={onScroll} />

<Seo
	title={post.title}
	description={post.description}
	image={`/og/writing/${post.slug}.png`}
	type="article"
	published={post.date}
	modified={post.updated ?? post.date}
	jsonld={[
		{
			'@type': 'BlogPosting',
			headline: post.title,
			description: post.description,
			datePublished: post.date,
			dateModified: post.updated ?? post.date,
			url,
			mainEntityOfPage: url,
			image: `https://alexheffernan.dev/og/writing/${post.slug}.png`,
			keywords: post.tags.join(', '),
			timeRequired: `PT${post.readingMinutes}M`,
			author: { '@id': 'https://alexheffernan.dev/#alex', '@type': 'Person', name: 'Alexander Heffernan', url: 'https://alexheffernan.dev' }
		},
		{
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Writing', item: 'https://alexheffernan.dev/writing' },
				{ '@type': 'ListItem', position: 2, name: post.title, item: url }
			]
		}
	]}
/>

<div class="progress" style="transform: scaleX({progress})" aria-hidden="true"></div>

<article class="page">
	<header class="wrap">
		<a class="back" href="/writing"><Icon name="back" size={16} /> All writing</a>
		<p class="meta"><time datetime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read</p>
		<h1>{post.title}</h1>
		<p class="dek">{post.description}</p>
		<ul class="chips">{#each post.tags as t}<li class="chip">{t}</li>{/each}</ul>
	</header>

	{#if post.cover}
		<figure class="cover"><img src={post.cover} alt={post.coverAlt ?? ''} width="1600" height="900" /></figure>
	{/if}

	<div class="prose body">{@html post.html}</div>

	<footer class="body end">
		<img src="/images/headshot.webp" alt="" width="56" height="56" loading="lazy" />
		<div>
			<p><strong>Thanks for reading.</strong> I'm Alex, a software engineer in Wellington building with AI. If this was useful, I'd love to hear what you think.</p>
			<div class="cta">
				{#key post.slug}<CopyLink />{/key}
				<a class="button ghost" href={share} rel="noopener"><Icon name="x" /> Share on X</a>
			</div>
		</div>
	</footer>

	{#if data.more.length}
		<section class="body more">
			<h2>Keep reading</h2>
			{#each data.more as p}
				<a href="/writing/{p.slug}"><time datetime={p.date}>{formatDate(p.date)}</time><strong>{p.title}</strong></a>
			{/each}
		</section>
	{/if}
</article>

<style>
	.progress { position: fixed; z-index: 30; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, var(--accent), var(--accent-2)); transform-origin: left; }
	.page { padding-top: clamp(48px, 8vw, 96px); }
	header { max-width: 820px; }
	.back { display: inline-flex; align-items: center; gap: 6px; margin-bottom: 36px; color: var(--muted); text-decoration: none; font-size: 0.92rem; }
	.back:hover { color: var(--text); }
	.meta { font: 0.82rem var(--mono); color: var(--faint); margin: 0; }
	h1 { font-size: clamp(2.4rem, 5.6vw, 4rem); line-height: 1.02; letter-spacing: -0.04em; margin: 18px 0 20px; }
	.dek { font-size: 1.25rem; color: var(--muted); margin: 0 0 24px; }
	.cover { width: min(1080px, calc(100% - 40px)); margin: 48px auto 0; border-radius: var(--radius); overflow: hidden; border: 1px solid var(--line); }
	.cover img { display: block; width: 100%; }
	.body { width: min(700px, calc(100% - 40px)); margin-inline: auto; }
	.prose { margin-top: 56px; }
	.end { display: grid; grid-template-columns: auto 1fr; gap: 20px; margin-top: 72px; padding-top: 36px; border-top: 1px solid var(--line); }
	.end img { width: 56px; height: 56px; border-radius: 16px; object-fit: cover; }
	.end p { margin: 0 0 18px; color: var(--muted); }
	.end strong { color: var(--text); }
	.cta { display: flex; flex-wrap: wrap; gap: 10px; }
	.more { margin-top: 64px; }
	.more h2 { font: 600 0.76rem var(--mono); letter-spacing: 0.1em; text-transform: uppercase; color: var(--faint); margin-bottom: 12px; }
	.more a { display: grid; gap: 4px; padding: 18px 0; border-bottom: 1px solid var(--line); text-decoration: none; }
	.more time { font: 0.78rem var(--mono); color: var(--faint); }
	.more strong { font: 700 1.2rem var(--display); letter-spacing: -0.02em; }
	.more a:hover strong { color: var(--accent); }
</style>
