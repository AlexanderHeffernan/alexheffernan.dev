<script lang="ts">
	import Seo from '#lib/Seo.svelte';
	import CopyLink from '#lib/CopyLink.svelte';
	import Icon from '#lib/Icon.svelte';
	import Player from '#lib/Player.svelte';
	import { formatDate, spy } from '#lib/reveal.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const p = $derived(data.project);
	const url = $derived(`https://alexheffernan.dev/projects/${p.slug}`);
	const media = $derived(p.media?.length ? p.media : p.cover ? [{ src: p.cover, alt: `${p.title} preview` }] : []);
	const isVideo = (src: string) => src.endsWith('.mp4');

	let track = $state<HTMLElement>();
	let current = $state(0);
	let reading = $state('');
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
				const video = slide.querySelector('video.clip') as HTMLVideoElement | null;
				if (e.isIntersecting) {
					current = Number(slide.dataset.i);
					if (video && !matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});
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
	<!-- The first screen holds everything at a glance: the film or pictures, what it is, and where to go. -->
	<header class="head">
		<a class="back" href="/#projects" aria-label="Back to projects"><Icon name="back" size={18} /></a>
		<div class="id">
			{#if p.icon}<img class="app-icon" class:pixel={p.icon.endsWith('.png')} data-icon={p.slug} src={p.icon} alt="" width="56" height="56" />{/if}
			<div>
				<h1>{p.title}</h1>
				<div class="meta"><span>{p.kind}</span><span>{formatDate(p.date)}</span></div>
			</div>
		</div>
		{#key p.slug}<CopyLink compact />{/key}
	</header>
	<section class="stage">
		<div class="media">
			{#if media.length}
				<section class="viewer" aria-roledescription="carousel" aria-label="{p.title} media">
					<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
					<div class="track" role="group" bind:this={track} use:slides={media} tabindex="0" onkeydown={keys} aria-label="Use the arrow keys to move between items">
						{#each media as m, i (p.slug + m.src)}
							<figure class="slide" data-i={i} aria-label="{i + 1} of {media.length}">
								<div class="backdrop" style="background-image: url({m.poster ?? (isVideo(m.src) ? '' : m.src)})"></div>
								{#if isVideo(m.src) && m.audio}
									<Player src={m.src} poster={m.poster} alt={m.alt} active={current === i} />
								{:else if isVideo(m.src)}
									<video class="clip" src={m.src} poster={m.poster} playsinline muted loop preload={i === 0 ? 'metadata' : 'none'} aria-label={m.alt}></video>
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
			{/if}
		</div>

		<div class="panel">
			<p class="tagline">{p.tagline}</p>
			<p class="summary">{p.description}</p>
			<div class="cta">
				{#if p.links.site}<a class="button primary" href={p.links.site} rel="noopener">Check it out <Icon name="external" /></a>{/if}
				{#if p.links.repo}<a class="button ghost" href={p.links.repo} rel="noopener"><Icon name="github" /> Source</a>{/if}
			</div>
			{#if p.metrics}
				<dl class="metrics">
					{#each p.metrics as m}<div><dd>{m.value}</dd><dt>{m.label}</dt></div>{/each}
				</dl>
			{/if}
			<a class="story" href="#story">Read the story <Icon name="arrow" size={16} /></a>
		</div>
	</section>

	<div class="wrap">
		<div class="layout">
			{#key p.slug}<div class="prose" id="story" use:spy={{ targets: 'h2[id]', set: (id) => (reading = id) }}>{@html p.html}</div>{/key}
			<aside>
				{#if data.contents.length > 1}
					<nav class="contents" aria-labelledby="contents">
						<h2 id="contents">On this page</h2>
						{#each data.contents as c}<a href="#{c.id}" aria-current={reading === c.id ? 'location' : undefined}>{@html c.title}</a>{/each}
					</nav>
				{/if}
				<h2>Built with</h2>
				<ul class="chips">{#each p.stack as s}<li class="chip">{s}</li>{/each}</ul>
			</aside>
		</div>

		<a class="next card" href="/projects/{data.next.slug}" style="--next: {data.next.accent ?? 'var(--accent)'}">
			{#if data.next.poster}<img class="next-art" src={data.next.poster} alt="" loading="lazy" />{/if}
			<div class="next-copy">
				<span>Next project</span>
				<strong>{#if data.next.icon}<img data-icon={data.next.slug} src={data.next.icon} alt="" width="40" height="40" />{/if}{data.next.title}</strong>
				<p>{data.next.tagline}</p>
			</div>
			<Icon name="arrow" size={22} />
		</a>
	</div>
</article>

<style>
	.page { position: relative; overflow-x: clip; }
	.glow { position: absolute; inset: -80px 0 auto; height: 720px; z-index: -1; pointer-events: none; background: radial-gradient(60% 70% at 50% 0%, color-mix(in srgb, var(--tone) 22%, transparent), transparent 70%); }

	/* A title row, then the media and details side by side, sized so both fit the first screen with room to spare. */
	.head { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 18px; width: var(--wrap); margin: 0 auto; padding: 14px 0 22px; }
	.stage { --chrome: 80px + 104px + 24px; display: grid; --fit: calc((100svh - (var(--chrome)) - 64px) * 1.6); grid-template-columns: minmax(0, min(var(--fit), 100% - 380px)) minmax(340px, 1fr); align-items: center; gap: clamp(28px, 3.4vw, 52px); width: var(--wrap); margin: 0 auto; }
	.stage:not(:has(.thumbs)) { --fit: calc((100svh - (var(--chrome))) * 1.6); }
	.panel { max-width: 520px; }
	.media { display: grid; justify-items: center; gap: 12px; min-width: 0; }
	.viewer { position: relative; width: 100%; border-radius: calc(var(--radius) + 6px); overflow: hidden; border: 1px solid var(--line-strong); background: #05060c; box-shadow: 0 50px 120px -50px color-mix(in srgb, var(--tone) 55%, transparent); }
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

	.thumbs { display: flex; gap: 8px; max-width: 100%; margin: 0; padding: 2px; list-style: none; overflow-x: auto; scrollbar-width: none; }
	.thumbs button { position: relative; display: block; width: 84px; aspect-ratio: 16 / 10; padding: 0; border-radius: 9px; overflow: hidden; border: 1px solid var(--line-strong); opacity: .55; transition: opacity 200ms, border-color 200ms, translate 200ms; }
	.thumbs button:hover { opacity: .85; translate: 0 -2px; }
	.thumbs button.on { opacity: 1; border-color: var(--tone); box-shadow: 0 0 0 1px var(--tone); }
	.thumbs img { width: 100%; height: 100%; object-fit: cover; }
	.play { position: absolute; inset: 0; margin: auto; width: 22px; height: 22px; border-radius: 50%; background: #000a; }
	.play::after { content: ''; position: absolute; left: 8px; top: 6px; border: 5px solid transparent; border-left: 8px solid #fff; }

	.panel { display: grid; align-content: center; gap: 16px; min-width: 0; }
	.back { display: inline-grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--line-strong); color: var(--muted); text-decoration: none; font-size: .92rem; font-weight: 500; transition: color 200ms, background 200ms, border-color 200ms; }
	.back:hover { color: var(--text); background: rgb(255 255 255 / .05); border-color: rgb(255 255 255 / .24); }
	.back :global(svg) { transition: translate 250ms cubic-bezier(.2,.7,.2,1); }
	.back:hover :global(svg) { translate: -3px 0; }
	.id { display: flex; align-items: center; gap: 16px; min-width: 0; }
	.app-icon { flex: none; width: 52px; height: 52px; border-radius: 23%; box-shadow: 0 18px 40px -16px color-mix(in srgb, var(--tone) 70%, #000), 0 0 0 1px #ffffff1a; }
	.app-icon.pixel { image-rendering: pixelated; border-radius: 12%; }
	h1 { font-size: clamp(1.9rem, 3vw, 2.7rem); margin: 0; letter-spacing: -0.045em; line-height: 1; }
	.meta { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 7px; font: 0.78rem var(--mono); color: var(--faint); }
	.head :global(.compact) { width: 44px; min-height: 44px; }
	.tagline { margin: 0; font: 650 clamp(1.15rem, 1.5vw, 1.35rem)/1.3 var(--display); letter-spacing: -.02em; color: var(--text); text-wrap: balance; }
	.summary { margin: 0; color: var(--muted); font-size: .95rem; line-height: 1.6; }
	.story { display: inline-flex; align-items: center; gap: 8px; justify-self: start; color: var(--tone); font-size: .92rem; font-weight: 600; text-decoration: none; }
	.story :global(svg) { rotate: 90deg; transition: translate 250ms cubic-bezier(.2,.7,.2,1); }
	.story:hover :global(svg) { translate: 0 3px; }
	.cta { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
	.cta .button:not(:global(.compact)) { padding: 0 18px; }
	.button.primary { background: var(--tone); }

	.metrics { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1px; margin: 6px 0 0; background: var(--line); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; }
	.metrics div { padding: 14px 16px; background: var(--page); }
	.metrics dd { margin: 0; font: 800 clamp(1.4rem, 2vw, 1.8rem)/1 var(--display); letter-spacing: -0.04em; color: var(--tone); }
	.metrics dt { margin-top: 6px; color: var(--muted); font-size: 0.8rem; line-height: 1.3; }

	.layout { display: grid; grid-template-columns: minmax(0, 720px) 220px; justify-content: space-between; gap: 56px; margin-top: clamp(36px, 4vw, 56px); }
	aside h2 { font: 600 0.76rem var(--mono); letter-spacing: 0.1em; text-transform: uppercase; color: var(--faint); margin-bottom: 14px; }
	aside { position: sticky; top: 100px; align-self: start; }
	.contents { display: grid; margin-bottom: 34px; }
	.contents a { padding: 6px 0 6px 14px; border-left: 2px solid var(--line-strong); color: var(--muted); font-size: .9rem; line-height: 1.4; text-decoration: none; transition: color 200ms, border-color 200ms; }
	.contents a:hover { color: var(--text); }
	.contents a[aria-current] { color: var(--text); border-color: var(--tone); }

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

	@media (max-width: 960px) {
		.head { grid-template-columns: 1fr auto; gap: 16px; padding-top: 6px; }
		.head .back { grid-column: 1; justify-self: start; }
		.head :global(.compact) { grid-column: 2; grid-row: 1; }
		.id { grid-column: 1 / -1; }
		.stage { grid-template-columns: 1fr; gap: 20px; }
		.viewer, .media:not(:has(.thumbs)) .viewer { width: 100%; }
		.layout { grid-template-columns: 1fr; gap: 32px; }
		aside { position: static; }
		.contents { display: none; }
		.next { grid-template-columns: 1fr; padding: 14px 14px 24px; }
		.next > :global(svg) { display: none; }
	}
</style>
