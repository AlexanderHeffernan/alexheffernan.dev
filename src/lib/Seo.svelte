<script lang="ts">
	import { dev } from '$app/env';
	import { page } from '$app/state';

	const SITE = 'https://alexheffernan.dev';

	let {
		title,
		description,
		image = '/og/home.png',
		type = 'website',
		published,
		modified,
		jsonld = []
	}: {
		title: string;
		description: string;
		image?: string;
		type?: 'website' | 'article' | 'profile';
		published?: string;
		modified?: string;
		jsonld?: Record<string, unknown>[];
	} = $props();

	const canonical = $derived(SITE + page.url.pathname.replace(/\/$/, '') || SITE);
	const fullTitle = $derived(title.includes('Alex Heffernan') ? title : `${title} · Alex Heffernan`);
	// A shared preview link shows its own card, since the live site may not have that image yet.
	const imageUrl = $derived(image.startsWith('http') ? image : (dev ? `https://${page.url.host}` : SITE) + image);
	// Escape "<" so post text can never close the script tag.
	const ld = $derived(jsonld.map((j) => JSON.stringify({ '@context': 'https://schema.org', ...j }).replace(/</g, '\\u003c')));
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:site_name" content="Alex Heffernan" />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:type" content={type} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={title} />
	<meta property="og:locale" content="en_NZ" />
	{#if published}<meta property="article:published_time" content={published} />{/if}
	{#if modified}<meta property="article:modified_time" content={modified} />{/if}
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@AlexH2035" />
	<meta name="twitter:creator" content="@AlexH2035" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />
	{#each ld as json}
		{@html `<script type="application/ld+json">${json}</script>`}
	{/each}
</svelte:head>
