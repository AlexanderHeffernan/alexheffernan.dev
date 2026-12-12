<script lang="ts">
	import Icon from '#lib/Icon.svelte';
	import Bay from './Bay.svelte';
	import { getContext, onMount } from 'svelte';
	const webgl = getContext<typeof import('../routes/3d/render.ts').renderScene | undefined>('webgl');
	import { getTheme } from './theme.ts';
	import { parallax } from './parallax.ts';
	const theme = getTheme();
	import type { Profile } from '#lib/server/content.ts';
	let { profile }: { profile: Profile } = $props();
	let contact: HTMLElement;
	let Workstation = $state<typeof import('./Workstation.svelte').default>();
	onMount(() => {
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			observer.disconnect();
			if (webgl) {
				showCanvas = true;
				return;
			}
			import('./Workstation.svelte').then(module => Workstation = module.default);
		}, { rootMargin: '1500px 0px' });
		observer.observe(contact);
		return () => observer.disconnect();
	});
	let showCanvas = $state(false);
</script>

<section class="section" id="contact" bind:this={contact}>
	<div class="wrap" data-reveal>
		<h2>Say hello<span>.</span></h2>
		<p>What are you working on? I’d love to see it.</p>
		<a class="button primary" href="mailto:{profile.email}"><Icon name="mail" />{profile.email}</a>
		<div class="social">
			<a href={profile.links.github}><Icon name="github" />GitHub</a>
			<a href={profile.links.x}><Icon name="x" />X</a>
			<a href={profile.links.linkedin}><Icon name="linkedin" />LinkedIn</a>
		</div>
	</div>
	{#if showCanvas || Workstation}
		<button class="studio" use:parallax={webgl ? undefined : 'desk'} aria-label="Night mode at my desk" aria-pressed={theme.night} onclick={theme.toggle}>
			{#if webgl}
			<canvas aria-hidden="true" use:webgl={'desk'}></canvas>
			{:else if Workstation}
			<Bay windowView />
			<Workstation />
			{/if}
		</button>
	{:else}
		<div class="studio" aria-hidden="true"></div>
	{/if}
</section>

<style>
	section { overflow: clip; display: grid; grid-template-columns: minmax(0, 1fr); align-items: center; min-height: calc(100svh - 193px); }
	.wrap, .studio { grid-area: 1 / 1; }
	button.studio { animation: focus-in .35s ease-out; }
	@keyframes focus-in { from { opacity: 0; } }
	.wrap { padding-block: 54px; z-index: 1; pointer-events: none; }
	.wrap a { pointer-events: auto; }
	.studio:is(:hover,:focus-visible) { --ring: .8; }
	.studio:focus-visible::after { content: ''; position: absolute; inset: 12% 10%; border: 2px solid var(--accent); border-radius: 12px; }
	h2 { font: 750 clamp(5rem, 8.6vw, 9rem)/.9 var(--display); letter-spacing: -.05em; max-width: 4em; margin-left: -.045em; }
	span, .social a:hover { color: var(--accent); }
	p { color: #d0cfdc; max-width: 29vw; margin: 26px 0; font-size: 1.1rem; text-wrap: balance; }
	.social, .social a { display: flex; align-items: center; gap: 8px; text-decoration: none; }
	.social { margin-top: 24px; gap: 24px; font-size: .95rem; }
	.studio {
		position: relative; justify-self: end; width: min(65%, max(98svh, 760px), 990px);
		margin-right: max(0px, (100vw - 1500px) / 2);
		aspect-ratio: 5/4;
		mask-image: linear-gradient(90deg,transparent,black 15%,black 92%,transparent),linear-gradient(transparent,black 14%,black 86%,transparent);
		mask-composite: intersect;
	}
	@media (max-width: 980px) {
		section { align-content: center; min-height: calc(100svh - 178px); }
		.wrap, .studio { grid-area: auto; }
		.wrap { padding: 32px 0; }
		h2 { max-width: none; font-size: min(18vw, 6rem); }
		p { max-width: none; }
		.button { padding-inline: 12px; font-size: .88rem; }
		.studio { width: 110%; justify-self: center; }
	}
</style>
