<script lang="ts">
	import { onDestroy } from 'svelte';
	let { compact = false } = $props();

	let label = $state('Copy link');
	let timer: ReturnType<typeof setTimeout>;
	async function copy() {
		const url = location.origin + location.pathname;
		try {
			await navigator.clipboard.writeText(url);
			label = 'Copied!';
			clearTimeout(timer);
			timer = setTimeout(() => label = 'Copy link', 1800);
		} catch {
			window.prompt('Copy this link', url);
		}
	}
	onDestroy(() => clearTimeout(timer));
</script>

<button class="button ghost" class:compact onclick={copy} aria-live="polite" aria-label={compact ? label : undefined} title={compact ? label : undefined}>
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
		<path d="M10 7l3-3a5 5 0 1 1 7 7l-3 3M7 10l-3 3a5 5 0 0 0 7 7l3-3M8 16l8-8"/>
	</svg>{#if !compact}{label}{/if}
</button>

<style>
	.compact { width: 48px; padding: 0; justify-content: center; }
</style>
