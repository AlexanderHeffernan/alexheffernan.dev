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
	:global(.landscape:has(canvas[data-rendered]) > svg[data-depth=".92"]),
	:global(.studio:has(canvas[data-rendered]) > svg[data-depth="1"]) { display: none; }
</style>
