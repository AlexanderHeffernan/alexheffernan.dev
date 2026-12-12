<script lang="ts">
	import Seo from '#lib/Seo.svelte';
	import CopyLink from '#lib/CopyLink.svelte';
	import Icon from '#lib/Icon.svelte';
	import { formatDate } from '#lib/reveal.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const p = $derived(data.project);
	const url = $derived(`https://alexheffernan.dev/projects/${p.slug}`);
	const media = $derived(p.media?.length ? p.media : p.cover ? [{ src: p.cover, alt: `${p.title} preview` }] : []);
	const isVideo = (src: string) => src.endsWith('.mp4');

	let track = $state<HTMLElement>();
	let current = $state(0);
	$effect(() => { void p.slug; current = 0; track?.scrollTo({ left: 0 }); });

	function go(i: number) {
		if (!track) return;
		const n = (i + media.length) % media.length;
		track.scrollTo({ left: n * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
	}
	// The slide in view sets the current item; clips play only while their slide is showing.
	function slides(node: HTMLElement, _items: unknown) {
		const observer = new IntersectionObserver((entries) => {
			for (const e of entries) {
				const slide = e.target as HTMLElement;
				const video = slide.querySelector('video');
				if (e.isIntersecting) {
					current = Number(slide.dataset.i);
					if (video && !video.controls && !matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});
				} else video?.pause();
			}
		}, { root: node, threshold: 0.6 });
		const observe = () => node.querySelectorAll('.slide').forEach((s) => observer.observe(s));
		observe();
		return { update: () => { observer.disconnect(); observe(); }, destroy: () => observer.disconnect() };
	}
	function keys(e: KeyboardEvent) {
		if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
		if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
	}
</script>

<Seo
	title={`${p.title}: ${p.tagline}`}
	description={p.description}
	image={`/og/projects/${p.slug}.png`}
	type="article"
	jsonld={[
		{
			'@type': /game/i.test(p.kind) ? 'VideoGame' : /app|cli|crate|library/i.test(p.kind) ? 'SoftwareApplication' : 'CreativeWork',
			name: p.title,
			description: p.description,
			url,
			dateCreated: p.date,
			author: { '@id': 'https://alexheffernan.dev/#alex', '@type': 'Person', name: 'Alexander Heffernan' },
			...(p.links.repo ? { codeRepository: p.links.repo } : {}),
			...(p.links.site ? { sameAs: p.links.site } : {}),
			keywords: p.stack.join(', ')
		},
		{
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Projects', item: 'https://alexheffernan.dev/#projects' },
				{ '@type': 'ListItem', position: 2, name: p.title, item: url }
			]
		}
	]}
/>

<article class="page" style="--tone: {p.accent ?? 'var(--accent)'}">
	<div class="glow" aria-hidden="true"></div>
	<div class="wrap">
		<a class="back" href="/#projects"><Icon name="back" size={16} /> Projects</a>
		<header>
			{#if p.icon}<img class="app-icon" class:pixel={p.icon.endsWith('.png')} src={p.icon} alt="" width="96" height="96" />{/if}
			<div class="heading">
				<div class="meta">
					<span class="status {p.status}">{p.status.replace('-', ' ')}</span>
					<span>{p.kind}</span>
					<span>{formatDate(p.date)}</span>
				</div>
				<h1>{p.title}</h1>
				<p class="tagline">{p.tagline}</p>
			</div>
			<div class="cta">
				{#if p.links.site}<a class="button primary" href={p.links.site} rel="noopener">Visit <Icon name="external" /></a>{/if}
				{#if p.links.repo}<a class="button ghost" href={p.links.repo} rel="noopener"><Icon name="github" /> Source</a>{/if}
				{#key p.slug}<CopyLink />{/key}
			</div>
		</header>

		{#if media.length}
			<section class="viewer" aria-roledescription="carousel" aria-label="{p.title} media">
				<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
				<div class="track" role="group" bind:this={track} use:slides={media} tabindex="0" onkeydown={keys} aria-label="Use the arrow keys to move between items">
					{#each media as m, i (p.slug + m.src)}
						<figure class="slide" data-i={i} aria-label="{i + 1} of {media.length}">
							<div class="backdrop" style="background-image: url({m.poster ?? (isVideo(m.src) ? '' : m.src)})"></div>
							{#if isVideo(m.src)}
								<video src={m.src} poster={m.poster} playsinline preload={i === 0 ? 'metadata' : 'none'}
									controls={m.audio} muted={!m.audio} loop={!m.audio} aria-label={m.alt}></video>
							{:else}
								<img src={m.src} alt={m.alt} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
							{/if}
						</figure>
					{/each}
				</div>
				{#if media.length > 1}
					<button class="arrow back-arrow" aria-label="Previous" onclick={() => go(current - 1)}><Icon name="back" size={20} /></button>
					<button class="arrow fwd-arrow" aria-label="Next" onclick={() => go(current + 1)}><Icon name="arrow" size={20} /></button>
				{/if}
			</section>
			<div class="under">
				<p class="caption">{media[current]?.alt}</p>
				{#if media.length > 1}
					<ul class="thumbs">
						{#each media as m, i (p.slug + m.src)}
							<li>
								<button class:on={current === i} aria-label="Show {m.alt}" aria-current={current === i} onclick={() => go(i)}>
									<img src={m.poster ?? m.src} alt="" loading="lazy" />
									{#if isVideo(m.src)}<span class="play" aria-hidden="true"></span>{/if}
								</button>
							</li>
						{/each}
					</ul>
				{/if}
			</div>
		{/if}

		{#if p.metrics}
			<dl class="metrics">
				{#each p.metrics as m}<div><dd>{m.value}</dd><dt>{m.label}</dt></div>{/each}
			</dl>
		{/if}

		<div class="layout">
			<div class="prose">{@html p.html}</div>
			<aside>
				<h2>Built with</h2>
				<ul class="chips">{#each p.stack as s}<li class="chip">{s}</li>{/each}</ul>
			</aside>
		</div>

		<a class="next card" href="/projects/{data.next.slug}" style="--next: {data.next.accent ?? 'var(--accent)'}">
			{#if data.next.poster}<img class="next-art" src={data.next.poster} alt="" loading="lazy" />{/if}
			<div class="next-copy">
				<span>Next project</span>
				<strong>{#if data.next.icon}<img src={data.next.icon} alt="" width="40" height="40" />{/if}{data.next.title}</strong>
				<p>{data.next.tagline}</p>
			</div>
			<Icon name="arrow" size={22} />
		</a>
	</div>
</article>

<style>
	.page { position: relative; padding-top: clamp(40px, 6vw, 80px); overflow-x: clip; }
	.glow { position: absolute; inset: -80px 0 auto; height: 720px; z-index: -1; pointer-events: none; background: radial-gradient(60% 70% at 50% 0%, color-mix(in srgb, var(--tone) 22%, transparent), transparent 70%); }
	.back { display: inline-flex; align-items: center; gap: 6px; margin-bottom: 32px; color: var(--muted); text-decoration: none; font-size: 0.92rem; }
	.back:hover { color: var(--text); }

	header { display: grid; grid-template-columns: auto 1fr auto; align-items: end; gap: 18px 28px; }
	.app-icon { width: clamp(72px, 9vw, 104px); height: auto; border-radius: 23%; box-shadow: 0 24px 50px -18px color-mix(in srgb, var(--tone) 70%, #000), 0 0 0 1px #ffffff1a; }
	.app-icon.pixel { image-rendering: pixelated; border-radius: 12%; }
	.meta { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; font: 0.8rem var(--mono); color: var(--faint); }
	h1 { font-size: clamp(2.4rem, 6.4vw, 5rem); margin: 12px 0 8px; letter-spacing: -0.05em; overflow-wrap: anywhere; }
	.tagline { font-size: clamp(1.1rem, 2vw, 1.35rem); color: var(--muted); margin: 0; max-width: 32em; }
	.cta { display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; }
	.button.primary { background: var(--tone); }

	.viewer { position: relative; margin-top: clamp(32px, 4vw, 48px); border-radius: calc(var(--radius) + 6px); overflow: hidden; border: 1px solid var(--line-strong); background: #05060c; box-shadow: 0 50px 120px -50px color-mix(in srgb, var(--tone) 55%, transparent); }
	.track { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; overscroll-behavior-x: contain; outline: none; }
	.track::-webkit-scrollbar { display: none; }
	.track:focus-visible { box-shadow: inset 0 0 0 2px var(--tone); }
	.slide { position: relative; flex: none; width: 100%; aspect-ratio: 16 / 10; margin: 0; scroll-snap-align: center; scroll-snap-stop: always; display: grid; place-items: center; overflow: hidden; }
	/* Portrait screenshots and posters sit on a blurred copy of themselves instead of black bars. */
	.backdrop { position: absolute; inset: -40px; background: center / cover; filter: blur(40px) saturate(1.3) brightness(.45); }
	.slide img, .slide video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
	.arrow { position: absolute; top: 50%; translate: 0 -50%; display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; color: #fff; background: #0a0b14b3; backdrop-filter: blur(10px); border: 1px solid #ffffff2b; opacity: 0; transition: opacity 250ms, background 200ms, scale 200ms; }
	.back-arrow { left: 16px; } .fwd-arrow { right: 16px; }
	.viewer:hover .arrow, .arrow:focus-visible { opacity: 1; }
	.arrow:hover { background: color-mix(in srgb, var(--tone) 70%, #000); scale: 1.06; }
	@media (hover: none) { .arrow { display: none; } }

	.under { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-top: 14px; }
	.caption { margin: 0; color: var(--faint); font-size: .9rem; }
	.thumbs { display: flex; gap: 8px; margin: 0; padding: 0; list-style: none; overflow-x: auto; scrollbar-width: none; }
	.thumbs button { position: relative; display: block; width: 84px; aspect-ratio: 16 / 10; padding: 0; border-radius: 9px; overflow: hidden; border: 1px solid var(--line-strong); opacity: .55; transition: opacity 200ms, border-color 200ms, translate 200ms; }
	.thumbs button:hover { opacity: .85; translate: 0 -2px; }
	.thumbs button.on { opacity: 1; border-color: var(--tone); box-shadow: 0 0 0 1px var(--tone); }
	.thumbs img { width: 100%; height: 100%; object-fit: cover; }
	.play { position: absolute; inset: 0; margin: auto; width: 22px; height: 22px; border-radius: 50%; background: #000a; }
	.play::after { content: ''; position: absolute; left: 8px; top: 6px; border: 5px solid transparent; border-left: 8px solid #fff; }

	.metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; margin: 48px 0 0; background: var(--line); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; }
	.metrics div { padding: 24px; background: var(--page); }
	.metrics dd { margin: 0; font: 800 clamp(1.8rem, 3.4vw, 2.6rem)/1 var(--display); letter-spacing: -0.04em; color: var(--tone); }
	.metrics dt { margin-top: 8px; color: var(--muted); font-size: 0.88rem; }

	.layout { display: grid; grid-template-columns: minmax(0, 720px) 220px; justify-content: space-between; gap: 56px; margin-top: 56px; }
	aside h2 { font: 600 0.76rem var(--mono); letter-spacing: 0.1em; text-transform: uppercase; color: var(--faint); margin-bottom: 14px; }
	aside { position: sticky; top: 100px; align-self: start; }

	.next { position: relative; display: grid; grid-template-columns: 220px 1fr auto; align-items: center; gap: 28px; margin-top: 80px; padding: 14px 30px 14px 14px; text-decoration: none; overflow: hidden; transition: border-color 300ms, translate 300ms; }
	.next:hover { border-color: color-mix(in srgb, var(--next) 55%, var(--line)); translate: 0 -3px; }
	.next-art { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 10px; transition: scale 500ms cubic-bezier(.2,.7,.2,1); }
	.next:hover .next-art { scale: 1.03; }
	.next-copy { display: grid; gap: 6px; }
	.next span { font: 0.76rem var(--mono); color: var(--faint); text-transform: uppercase; letter-spacing: 0.1em; }
	.next strong { display: flex; align-items: center; gap: 12px; font: 750 1.8rem var(--display); letter-spacing: -0.03em; }
	.next strong img { border-radius: 10px; }
	.next p { margin: 0; color: var(--muted); }
	.next > :global(svg) { color: var(--next); transition: translate 300ms; }
	.next:hover > :global(svg) { translate: 4px 0; }

	@media (max-width: 860px) {
		header { grid-template-columns: 1fr; align-items: start; }
		.app-icon { width: 64px; }
		.cta { justify-content: flex-start; }
		.layout { grid-template-columns: 1fr; gap: 32px; }
		aside { position: static; }
		.metrics { grid-template-columns: repeat(2, 1fr); }
		.under { flex-direction: column-reverse; align-items: flex-start; }
		.next { grid-template-columns: 1fr; padding: 14px 14px 24px; }
		.next > :global(svg) { display: none; }
	}
</style>
