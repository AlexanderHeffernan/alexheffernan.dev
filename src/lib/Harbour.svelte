<script lang="ts">
	import Bay from './Bay.svelte';
	import Pohutukawa from './Pohutukawa.svelte';
	import { getTheme } from './theme.ts';
	import { parallax } from './parallax.ts';
	import { rest } from './reveal.ts';
	import { getContext } from 'svelte';
	const webgl = getContext<typeof import('../routes/3d/render.ts').renderScene | undefined>('webgl');
	const theme = getTheme();
</script>

<div class="scene" use:rest use:parallax={webgl ? undefined : 'harbour'} class:discover={theme.automatic}>
	<div class="landscape" aria-hidden="true">
		{#if webgl}
		<canvas aria-hidden="true" use:webgl={'harbour'}></canvas>
		{:else}
		<Bay />
		{#each Array(17) as _, i}
			<i style="left:{(i * 37) % 60 + 5}%;top:{(i * 17) % 14 + 5}%;animation-delay:-{i * .71}s"></i>
		{/each}
		<span class="meteor"></span>
		{/if}
	</div>
	{#if !webgl}
	<div class="canopy" aria-hidden="true">
		<svg data-depth="1.85" data-anchor viewBox="0 0 1000 800"><Pohutukawa /></svg>
	</div>
	{/if}
	<button class="sky" aria-label="Night mode" aria-pressed={theme.night} onclick={theme.toggle}></button>
</div>

<style>
	.scene, .landscape, .scene::after { position: absolute; inset: 0; pointer-events: none; }
	.scene { overflow: clip; isolation: isolate; }
	.landscape, .canopy {
		position: absolute;
		left: min(73%, 50% + 410px); top: 50%; translate: -50% -50%;
		width: min(149dvh, clamp(69vw, 119dvh, 82vw)); aspect-ratio: 5/4; bottom: auto; right: auto;
		mask-image: linear-gradient(transparent,black 18%,black 81%,transparent),linear-gradient(90deg,transparent,black 18%,black 93%,transparent);
		mask-composite: intersect;
	}
	.canopy { left: auto; right: 0; translate: 0 -50%; mask-image: linear-gradient(transparent,black 18%,black 81%,transparent); }
	.canopy svg { display: block; width: 100%; transform-origin: 100% 40%; translate: 18% 0; }
	.scene::after { content: ''; background: linear-gradient(90deg,#07091a 39%,#07091acc 46%, transparent 61%),linear-gradient(#07091abf, transparent 21%); }
	.scene::before { content: ''; position: absolute; inset: 0; background: linear-gradient(transparent 76%, var(--page)); z-index: 1; }
	.sky { position: absolute; inset: 0 0 0 43%; pointer-events: auto; cursor: pointer; touch-action: manipulation; }
	.discover { --pulse: visible; }
	.scene:has(.sky:is(:hover,:focus-visible)) { --ring: .8; }
	i { position: absolute; background: var(--light,#fff5cb); }
	i { animation: glint 5s ease-in-out infinite; width: 6px; height: 6px; clip-path: polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%); }
	.meteor { position: absolute; top: 12%; left: 64%; width: 90px; height: 2px; background: linear-gradient(90deg, white, transparent); rotate: -29deg; animation: fly 9s infinite; }
	@keyframes fly { 0%, 80%, 100% { opacity: 0; transform: translateX(0); } 84% { opacity: 1; } 92% { opacity: 0; transform: translateX(-340px); } }
	@keyframes glint { 0%, 55%, 100% { opacity: 0; } 78% { opacity: .95; } }
	@media (max-width: 1200px) {
		.scene::after { background: linear-gradient(90deg,#07091a 39%,#07091ab0 49%,transparent 66%); }
	}
	@media (max-width: 760px), (max-aspect-ratio: 1/1) {
		.landscape, .canopy {
			--art-width: max(100vw, var(--scene-height) * 1.25);
			width: var(--art-width);
			top: calc(100% - max(var(--scene-height) / 2, var(--art-width) * .25 + 34px));
			mask-image: linear-gradient(transparent,black 18%,black 81%,transparent);
		}
		.landscape { left: 50%; }
		.canopy svg { translate: 13% 0; }
		.scene::after { background: linear-gradient(#07091a calc(100% - var(--scene-height) - 10px), transparent calc(100% - var(--scene-height) + 26px)); }
		.scene::before { background: linear-gradient(transparent calc(100% - 92px), var(--page)); }
		.sky { inset: auto 0 0; height: var(--scene-height); }
	}
</style>
