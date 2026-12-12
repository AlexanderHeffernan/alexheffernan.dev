<script lang="ts">
	import { setContext } from 'svelte';
	import Home from '../+page.svelte';
	import { renderScene } from './render.ts';
	import type { PageProps } from './$types';
	let props: PageProps = $props();
	setContext('webgl', renderScene);
</script>

<svelte:head><meta name="robots" content="noindex" /></svelte:head>
<Home {...props} />

<style>
	:global(.landscape canvas), :global(.studio canvas) { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
	:global(canvas:not([data-rendered])) { background: radial-gradient(ellipse at center, var(--accent), transparent 68%); opacity: .25; }
</style>
