<script lang="ts">
	import '../app.css';
	import displayFont from '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2?url';
	import bodyFont from '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url';
	import Icon from '#lib/Icon.svelte';
	import Mark from '#lib/Mark.svelte';
	import FirstLight from '#lib/FirstLight.svelte';
	import { setTheme } from '#lib/theme.ts';
	import { reveal, showNow, spy, relative, formatDate, prepareImages } from '#lib/reveal.ts';
	import { onNavigate } from '$app/navigation';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
	const { profile, archive, updated } = $derived(data);

	// Pages are prerendered, so the relative time is worked out in the browser.
	let updatedText = $state('');
	let floating = $state(false);
	let open = $state(false);
	let past = $state(false);
	let section = $state('');
	let toggle: HTMLButtonElement;
	let clock = $state<Record<string, string>>({});
	let override = $state<boolean>();
	const theme = setTheme({
		get hour() { return Number(clock.hour); },
		get minute() { return clock.minute; },
		get weekday() { return clock.weekday; },
		get automatic() { return override === undefined; },
		get night() { return override ?? (this.hour < 6 || this.hour >= 20); },
		toggle(event) {
			// A sun, moon or glow still moving picks up from where it is, instead of the next animation
			// restarting from its first keyframe, which flashes the sky on quick clicks.
			for (const el of document.querySelectorAll<SVGElement>('.horizon :is(.body, .leaving, .glow)')) {
				const moving = el.getAnimations().some((a) => a.playState === 'running');
				const style = getComputedStyle(el);
				const y = `${new DOMMatrixReadOnly(style.transform === 'none' ? undefined : style.transform).f}px`;
				for (const [key, value] of [['--y0', y], ['--y1', y], ['--o0', style.opacity], ['--o1', style.opacity]])
					if (moving) el.style.setProperty(key, value); else el.style.removeProperty(key);
			}
			override = !theme.night;
			if (!('registerProperty' in CSS) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
			const scene = (event.currentTarget as HTMLElement).closest('.scene, .studio')!;
			const target = scene.querySelector<HTMLElement>(override ? '.horizon.night' : '.horizon.day')!;
			const { left, top, width, height } = target.getBoundingClientRect();
			const x = event.detail ? event.clientX - left : width * .486;
			const y = event.detail ? event.clientY - top : height * .334;
			const feather = Math.min(150, width * .18);
			const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) + feather;

			// Retarget from the painted edge, even when clicks arrive faster than a frame.
			const moving = scene.querySelector<HTMLElement>('.horizon[data-wave]');
			const layer = moving ?? target;
			const style = getComputedStyle(layer);
			const from = (key: string, fallback: number) => moving ? style.getPropertyValue(key) : `${fallback}px`;
			const start = { '--wave-radius': from('--wave-radius', 0), '--wave-x': from('--wave-x', x), '--wave-y': from('--wave-y', y) };
			const end = { '--wave-radius': layer === target ? `${radius}px` : '0px', '--wave-x': `${x}px`, '--wave-y': `${y}px` };
			const distance = Math.abs(parseFloat(end['--wave-radius']) - parseFloat(start['--wave-radius']));
			moving?.getAnimations()[0]?.cancel();
			layer.dataset.wave = '';
			layer.style.setProperty('--feather', `${feather}px`);
			const wave = layer.animate([start, end].map(frame => ({ ...frame, zIndex: 2 })), {
				fill: 'forwards',
				duration: moving ? 120 + 650 * Math.min(distance / radius, 1) : 1050,
				easing: moving ? 'cubic-bezier(.16,.53,.32,1)' : 'cubic-bezier(.28,.14,.29,1)'
			});
			wave.onfinish = () => {
				if (wave.playState !== 'finished') return;
				delete layer.dataset.wave;
				wave.cancel();
			};
		}
	});
	$effect(() => { document.documentElement.classList.toggle('night', theme.night); });
	onMount(() => {
		const formatter = new Intl.DateTimeFormat('en-GB', { timeZone: profile.timeZone, hour: '2-digit', minute: '2-digit', weekday: 'short' });
		const update = () => {
			clock = Object.fromEntries(formatter.formatToParts(new Date()).map(({ type, value }) => [type, value]));
		};
		update();
		const timer = setInterval(update, 10000);
		updatedText = relative(updated);
		const cleanup = prepareImages();
		// Anything that leaves the site, or a file like the résumé, opens in a new tab.
		const outbound = (event: MouseEvent) => {
			const a = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
			if (!a || a.target || a.hasAttribute('download')) return;
			if (!a.protocol.startsWith('http')) return;
			if (a.origin !== location.origin || a.pathname.endsWith('.pdf') || a.pathname.startsWith('/archive/')) {
				a.target = '_blank';
				a.rel = 'noopener';
			}
		};
		document.addEventListener('click', outbound, true);
		document.addEventListener('auxclick', outbound, true);
		return () => { clearInterval(timer); cleanup(); document.removeEventListener('click', outbound, true); document.removeEventListener('auxclick', outbound, true); };
	});

	// Pages cross-fade, and a project's icon travels between its card and its page.
	onNavigate((navigation) => {
		const { from, to } = navigation;
		if (!to || from?.url.pathname === to.url.pathname) return;
		// Smooth scrolling is for links within a page. Arriving on one should land in place.
		const root = document.documentElement;
		root.style.scrollBehavior = 'auto';
		const settle = () => setTimeout(() => root.style.removeProperty('scroll-behavior'), 100);
		if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
			void navigation.complete.then(settle, settle);
			return;
		}
		const slug = to.params?.slug ?? from?.params?.slug;
		let icon: HTMLElement | null = null;
		const lift = () => {
			icon?.style.removeProperty('view-transition-name');
			icon = document.querySelector<HTMLElement>(`[data-icon="${slug}"]`);
			if (!icon) return;
			icon.style.setProperty('view-transition-name', 'project-icon');
		};
		return new Promise<void>((resolve) => {
			lift();
			const transition = document.startViewTransition(async () => {
				resolve();
				await navigation.complete.catch(() => {});
				showNow();
				lift();
			});
			void transition.finished.finally(() => { icon?.style.removeProperty('view-transition-name'); settle(); });
		});
	});

	const home = $derived(page.url.pathname === '/3d' ? '/3d' : '/');
	const nav = [
		{ href: '/#projects', match: '/projects/', label: 'Projects' },
		{ href: '/#experience', label: 'Experience' },
		{ href: '/#education', label: 'Education' },
		{ href: '/#writing', match: '/writing/', label: 'Writing' }
	];
</script>

<svelte:window onscroll={() => floating = scrollY > 24}
	onkeydown={(e) => { if (open && e.key === 'Escape') { open = false; toggle.focus(); } }}
	onpointerdown={(e) => { if (!(e.target as Element).closest('.nav')) open = false; }} />

<svelte:head>
	<link rel="preload" href={displayFont} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href={bodyFont} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="alternate" type="application/rss+xml" title="Alex Heffernan: Writing" href="/rss.xml" />
</svelte:head>

{#if page.url.pathname === home}<FirstLight />{/if}
<a class="skip" href="#main">Skip to content</a>

<div class="nav-shell" class:floating class:open>
	<nav class="nav" aria-label="Main" onfocusout={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) open = false; }}>
		<a class="brand" href="{home}#top" aria-label="Alex Heffernan, home" onclick={() => open = false}>
			<Mark />
		</a>
		<button class="menu" bind:this={toggle} aria-expanded={open} aria-controls="sections" onclick={() => open = !open}>{open ? 'Close' : 'Menu'} <span></span></button>
		<div id="sections" class="links">
			{#each nav as item}
				<a href={page.url.pathname === home ? home + item.href.slice(1) : item.href} onclick={() => open = false} aria-current={item.match && page.url.pathname.startsWith(item.match) ? 'page' : section && item.href.endsWith(`#${section}`) ? 'location' : undefined}>{item.label}</a>
			{/each}
		</div>
		<div class="socials">
			<a class="icon" href={profile.links.github} aria-label="GitHub" rel="me noopener"><Icon name="github" /></a>
			<a class="icon" href={profile.links.x} aria-label="X" rel="me noopener"><Icon name="x" /></a>
			<a class="icon hide-sm" href={profile.links.linkedin} aria-label="LinkedIn" rel="me noopener"><Icon name="linkedin" /></a>
			<a class="button ghost small" href="{home}#contact" onclick={() => open = false}>Contact <Icon name="external"/></a>
		</div>
	</nav>
</div>

<main id="main" use:reveal use:spy={{ targets: ':scope > section[id]', set: (id) => (section = id) }}>
	{@render children()}
</main>

<footer class="footer wrap" class:past>
	<button class="archive" aria-expanded={past} aria-controls="past" onclick={() => past = !past}>
		<span class="thumbs" aria-hidden="true">
			{#each archive.slice(0, 3) as site}<img src={site.cover} alt="" width="72" height="45" loading="lazy" />{/each}
		</span>
		<span>Past versions <Icon name="arrow" size={13} /></span>
	</button>
	<div class="drawer" id="past" inert={!past}>
		<ul>
			{#each archive as site, i}
				<li style="--i: {i}">
					<a href={site.path}>
						<img src={site.cover} alt="The {site.year} version of this site" width="120" height="75" loading="lazy" />
						<span><b>{site.year}</b></span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
	<p class="updated">Updated <time datetime={updated} title={formatDate(updated.slice(0, 10))}>{updatedText || formatDate(updated.slice(0, 10))}</time></p>
</footer>

<style>
	.nav-shell { position: sticky; top: 0; height: 80px; z-index: 20; padding-top: 10px; pointer-events: none; }
	.nav {
		position: relative; pointer-events: auto; display: flex; align-items: center; gap: 6px; width: var(--wrap); margin: auto; height: 60px;
		border: 1px solid transparent; border-radius: 30px;
		transition: width .5s cubic-bezier(.2,1,.3,1), padding .4s, background .3s, border-color .3s, box-shadow .3s;
	}
	/* Floating, the bar is glass: a light tint over a strong blur, with a lit top edge, so the page shows through it. */
	.floating .nav, .open .nav { width: min(930px, 96%); padding: 0 10px 0 16px; background: linear-gradient(180deg, rgb(255 255 255 / .09), rgb(255 255 255 / .02)), rgb(16 17 34 / .42); -webkit-backdrop-filter: blur(14px) saturate(1.8) brightness(1.05); backdrop-filter: blur(14px) saturate(1.8) brightness(1.05); border-color: rgb(255 255 255 / .16); box-shadow: inset 0 1px 0 rgb(255 255 255 / .14), 0 12px 36px #0005; }
	.open .nav { background: linear-gradient(180deg, rgb(255 255 255 / .09), rgb(255 255 255 / .02)), rgb(16 17 34 / .72); }
	.floating .small { border-radius: 24px; }
	.menu { display: none; }
	.brand { display: inline-flex; align-items: center; gap: 10px; font: 700 1.02rem/1 var(--display); letter-spacing: -0.02em; text-decoration: none; white-space: nowrap; }
	.links { display: flex; gap: 2px; margin: 0 auto 0 20px; }
	.links a, .icon { padding: 8px 13px; border-radius: 10px; color: #edeef6; font-size: 0.95rem; font-weight: 500; text-decoration: none; transition: color 160ms, background 160ms; text-shadow: 0 1px 5px #080819; }
	.links a:hover, .icon:hover, .links a[aria-current] { color: var(--text); background: rgb(255 255 255 / 0.06); }
	.socials { display: flex; align-items: center; gap: 2px; }
	.icon { display: grid; place-items: center; width: 38px; height: 38px; padding: 0; }
	.small { min-height: 38px; padding: 0 16px; font-size: 0.9rem; margin-left: 14px; border-color: #ffffff50; background: #0b0c1a80; }

	.footer { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 0 18px; align-items: center; margin-top: clamp(60px, 7vw, 100px); padding: 36px 0 32px; border-top: 1px solid var(--line); }
	main:has(:global(#contact)) + .footer { margin-top: 0; border: 0; }
	.archive { display: inline-flex; align-items: center; gap: 14px; justify-self: start; padding: 0; color: var(--muted); font: inherit; font-size: 0.88rem; }
	.archive > span:last-child { display: inline-flex; align-items: center; gap: 6px; }
	.archive > span:last-child :global(svg) { transition: rotate 300ms cubic-bezier(.2,.7,.2,1); }
	.past .archive > span:last-child :global(svg) { rotate: 180deg; }
	.archive:hover, .past .archive { color: var(--text); }
	.thumbs { position: relative; display: block; width: 72px; height: 45px; margin-left: 8px; }
	.thumbs img {
		position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: top; border-radius: 6px;
		border: 1px solid var(--line-strong); box-shadow: 0 6px 16px rgb(0 0 0 / 0.5); filter: grayscale(0.6) brightness(0.8);
		transition: transform 350ms cubic-bezier(.3,.7,.4,1.3), filter 300ms, opacity 300ms;
	}
	.thumbs img:nth-child(1) { transform: rotate(-7deg) translate(-4px, 1px); }
	.thumbs img:nth-child(2) { transform: rotate(4deg) translate(5px, -1px); }
	.archive:hover .thumbs img { filter: none; }
	.archive:hover .thumbs img:nth-child(1) { transform: rotate(-12deg) translate(-12px, -2px); }
	.archive:hover .thumbs img:nth-child(2) { transform: rotate(8deg) translate(12px, -4px); }
	.thumbs { transition: width 400ms cubic-bezier(.2,.8,.2,1), margin 400ms; }
	.past .thumbs { width: 0; margin-left: -14px; }
	.past .thumbs img { opacity: 0; transform: translateY(14px) scale(.8); }
	/* The drawer slides open sideways, in the same row as its button, so the page never has to scroll. */
	.drawer { display: grid; grid-template-columns: 0fr; justify-self: start; min-width: 0; max-width: 100%; transition: grid-template-columns 520ms cubic-bezier(.2,.8,.2,1); }
	.past .drawer { grid-template-columns: 1fr; }
	.drawer ul { min-width: 0; overflow: hidden; display: flex; gap: 10px; margin: 0; padding: 6px 4px; list-style: none; }
	.drawer li { flex: none; opacity: 0; transform: translateX(-18px); transition: opacity 250ms, transform 420ms cubic-bezier(.2,.8,.2,1); }
	.past .drawer li { opacity: 1; transform: none; transition-delay: calc(140ms + var(--i) * 80ms); }
	.drawer a { display: flex; align-items: center; gap: 12px; padding: 6px 14px 6px 6px; border: 1px solid var(--line-strong); border-radius: 12px; color: var(--muted); font-size: .8rem; line-height: 1.25; text-decoration: none; white-space: nowrap; transition: border-color 200ms, background 200ms; }
	.drawer img { width: 72px; height: 45px; object-fit: cover; object-position: top; border-radius: 7px; transition: transform 300ms cubic-bezier(.2,.7,.2,1); }
	.drawer a:hover { color: var(--text); border-color: var(--accent); background: color-mix(in srgb, var(--accent) 8%, transparent); }
	.drawer a:hover img { transform: rotate(-3deg) scale(1.06); }
	.drawer b { display: block; color: var(--text); font: 600 .9rem/1.3 var(--display); }
	@media (prefers-reduced-motion: reduce) { .drawer, .drawer li { transition: none; } }
	.updated { margin: 0; color: var(--faint); font-size: 0.85rem; }

	@media (max-width: 930px) {
		.socials .icon { display: none; }
		.links { margin: auto; }
		.links a { padding: 10px; font-size: .87rem; }
	}
	@media (max-width: 700px) {
		.thumbs { width: 48px; height: 30px; }
		.footer { grid-template-columns: auto minmax(0, 1fr); row-gap: 14px; }
		.updated { grid-column: 1 / -1; }
		.drawer ul { overflow-x: auto; scrollbar-width: none; }
		.drawer a span { display: none; }
		.drawer img { width: 60px; height: 38px; }
		.archive, .updated { font-size: .78rem; }
		.open .links { animation: unfold .25s ease-out; }
		@keyframes unfold { from { opacity: 0; transform: translateY(-8px); } }
		.nav { height: 54px; }
		.menu { display: flex; align-items: center; gap: 8px; margin-left: auto; font-size: 14px; padding: 12px; }
		.menu span { width: 15px; height: 7px; border-block: 1.5px solid; }
		.links { display: none; position: absolute; left: 0; right: 0; top: 60px; border-radius: 20px; background: #121323; box-shadow: 0 14px 30px #0006; border: 1px solid var(--line-strong); padding: 8px; }
		.open .links { display: grid; }
		.links a { padding: 12px 16px; font-size: 16px; }
		.small { margin: 0; padding: 0 12px; font-size: 14px; }
	}
</style>
