<script lang="ts">
	import { page } from '$app/state';
	import Icon from '#lib/Icon.svelte';
</script>

<svelte:head><title>{page.status} · Alex Heffernan</title><meta name="robots" content="noindex" /></svelte:head>

<section class="wrap err">
	<p class="eyebrow">Error {page.status}</p>
	<h1>{page.status === 404 ? 'Nothing here' : 'Something broke'} <em>{page.status === 404 ? 'yet.' : 'on my end.'}</em></h1>
	<p>{page.status === 404 ? "This page doesn't exist, or it moved when I rebuilt the site." : page.error?.message}</p>
	<div class="cta">
		<a class="button primary" href="/">Go home <Icon name="arrow" /></a>
		<a class="button ghost" href="/#projects">See my projects</a>
		<a class="button ghost" href="/#writing">Read my writing</a>
	</div>
</section>

<style>
	.err { padding: clamp(80px, 14vw, 180px) 0 0; }
	h1 { font-size: clamp(2.8rem, 7vw, 5rem); margin: 18px 0 20px; letter-spacing: -0.045em; }
	p:not(.eyebrow) { color: var(--muted); font-size: 1.12rem; margin: 0 0 32px; }
	.cta { display: flex; flex-wrap: wrap; gap: 10px; }
</style>
