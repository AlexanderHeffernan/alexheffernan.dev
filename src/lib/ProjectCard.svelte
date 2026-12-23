<script lang="ts">
	import type { Project } from '#lib/server/content.ts';
	import Icon from './Icon.svelte';
	import { rest } from './reveal.ts';

	let { p }: { p: Omit<Project, 'html'> } = $props();
	let video = $state<HTMLVideoElement>();
	let playing = $state(false);
	const pixel = $derived(/\.png$/.test(p.icon ?? ''));
	const live = $derived(p.links.site ?? p.links.repo);

	// Stoke's tile is a small contribution graph, shaded the same way on every build.
	const cells = Array.from({ length: 7 * 22 }, (_, i) => (i * 37 + (i % 7) * 11 + ((i * i) % 13)) % 5);

	// Rashun's dropdown: each source drains and refills at its own pace, like a real day of use.
	const quotas = [
		{ id: 'amp', name: 'Amp', a: 67, b: 18, d: 7 },
		{ id: 'codex', name: 'Codex', a: 34, b: 88, d: 9 },
		{ id: 'copilot', name: 'Copilot', a: 92, b: 55, d: 11 }
	];

	// The HomeStagedIT API: its two clients on the left, what it talks to on the right.
	const clients = [{ y: 92, label: 'Mobile app' }, { y: 158, label: 'Legacy website' }];
	const stores = [{ y: 70, label: 'SQL Server' }, { y: 125, label: 'Blob storage' }, { y: 180, label: 'Telemetry' }];
	const requests = [
		['GET', '/jobs?status=staged', 200, 38], ['POST', '/inventory/items', 201, 112], ['GET', '/jobs/2841/items', 200, 64],
		['PATCH', '/items/9312', 200, 51], ['GET', '/schedule?week=50', 200, 27], ['POST', '/auth/refresh', 200, 19],
		['GET', '/contacts?q=tay', 200, 33], ['POST', '/items/9312/photos', 201, 284]
	] as const;

	// The poster is the clip's first frame, so showing it on hover is instant and playback picks up underneath.
	function play() {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		playing = true;
		video?.play().catch(() => {});
	}
	function stop() {
		playing = false;
		video?.pause();
	}
	// Clips start buffering as the card nears the screen, so hovering never waits on the network.
	// Phones have no hover, so there the clip plays while the card is in the middle of the screen.
	function watch(node: HTMLElement) {
		const warm = new IntersectionObserver(([e]) => {
			if (!e.isIntersecting || !video) return;
			video.preload = 'auto';
			warm.disconnect();
		}, { rootMargin: '400px 0px' });
		warm.observe(node);
		const center = matchMedia('(hover: hover)').matches ? null : new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop()), { rootMargin: '-35% 0px' });
		center?.observe(node);
		return { destroy: () => { warm.disconnect(); center?.disconnect(); } };
	}
	const glow = (e: PointerEvent) => {
		const el = e.currentTarget as HTMLElement;
		const r = el.getBoundingClientRect();
		el.style.setProperty('--x', `${e.clientX - r.left}px`);
		el.style.setProperty('--y', `${e.clientY - r.top}px`);
	};
</script>

<!-- The whole card opens the write-up through "Read more"; "Check it out" sits above it and goes to the product. -->
<article class="project card" style="--tone: {p.accent ?? 'var(--accent)'}"
	onpointermove={glow} onpointerenter={(e) => e.pointerType === 'mouse' && play()} onpointerleave={stop} onfocus={play} onblur={stop} use:watch use:rest>
	<div class="shot {p.slug}" class:playing>
		<div class="art" aria-hidden="true">
			{#if p.slug === 'stoke'}
				<div class="graph">{#each cells as level}<i style="--l: {level}"></i>{/each}</div>
			{:else if p.slug === 'lastpeek'}
				<span class="bubble one"></span><span class="bubble two"></span><span class="bubble three"></span>
			{:else if p.slug === 'rashun'}
				<div class="menubar">
					{#each quotas as q}<span class="mini" style="--a: {q.a}; --b: {q.b}; --d: {q.d}s; --c: var(--{q.id})"><img src="/projects/rashun/{q.id}.png" alt="" width="32" height="32" loading="lazy" /></span>{/each}
					<b>Thu 5 Mar&nbsp;&nbsp;1:51 pm</b>
				</div>
				<div class="dropdown">
					{#each quotas as q}
						<div class="row" style="--a: {q.a}; --b: {q.b}; --d: {q.d}s; --c: var(--{q.id})">
							<p><img src="/projects/rashun/{q.id}.png" alt="" width="32" height="32" loading="lazy" />{q.name}</p>
							<span class="meter"><i></i></span>
						</div>
					{/each}
				</div>
			{:else if p.slug === 'homestagedit-mobile'}
				<svg class="plan" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice">
					<g class="walls">
						<path d="M24 24h352v202H24z" />
						<path d="M196 24v62M196 120v24h58M290 144h86M24 144h76M136 144v82M136 144h24M254 144v82" />
					</g>
					<g class="furniture">
						<rect x="46" y="40" width="104" height="26" rx="8" /><rect x="58" y="80" width="80" height="40" rx="6" />
						<rect x="236" y="52" width="104" height="48" rx="10" />{#each [252, 280, 308] as x}<circle cx={x + 8} cy="40" r="6" /><circle cx={x + 8} cy="112" r="6" />{/each}
						<rect x="44" y="164" width="72" height="50" rx="6" /><rect x="282" y="186" width="74" height="26" rx="4" /><circle cx="180" cy="196" r="14" />
					</g>
				</svg>
			{:else if p.slug === 'homestagedit-api'}
				<svg class="flow" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid meet">
					{#each clients as c, i}
						<path id="api-in-{i}" class="wire" d="M122 {c.y}C142 {c.y} 142 125 152 125" />
						<g class="node" transform="translate(8 {c.y - 13})"><rect width="114" height="26" rx="8" /><circle cx="13" cy="13" r="2.8" /><text x="23" y="17">{c.label}</text></g>
						<circle class="packet" r="2.4"><animateMotion dur="2.4s" begin="{i * 0.9}s" repeatCount="indefinite"><mpath href="#api-in-{i}" /></animateMotion></circle>
						<circle class="packet back" r="2"><animateMotion dur="2.4s" begin="{1.2 + i * 0.9}s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1"><mpath href="#api-in-{i}" /></animateMotion></circle>
					{/each}
					{#each stores as st, i}
						<path id="api-out-{i}" class="wire" d="M248 125C264 125 264 {st.y} 280 {st.y}" />
						<g class="node store" transform="translate(280 {st.y - 13})"><rect width="112" height="26" rx="8" /><circle cx="13" cy="13" r="2.8" /><text x="23" y="17">{st.label}</text></g>
						<circle class="packet" r="2.4"><animateMotion dur="1.8s" begin="{0.4 + i * 0.6}s" repeatCount="indefinite"><mpath href="#api-out-{i}" /></animateMotion></circle>
					{/each}
				</svg>
				<div class="log">
					<div class="lines">{#each [...requests, ...requests] as [method, path, code, ms]}<p><b>{method}</b><span>{path}</span><i>{code}</i><em>{ms} ms</em></p>{/each}</div>
				</div>
			{/if}
			{#if p.icon}<img class="icon" class:pixel data-icon={p.slug} src={p.icon} alt="" width="128" height="128" loading="lazy" />{/if}
		</div>
		{#if p.motion}
			<video bind:this={video} src={p.motion} poster={p.motion.replace(/\.mp4$/, '.webp')} muted loop playsinline preload="none" aria-label="{p.title} in action" tabindex="-1"></video>
		{/if}
	</div>
	<div class="body">
		<div class="meta">
			<span class="kind">{p.kind.split(' · ')[0]}</span>
		</div>
		<h3>{p.title}</h3>
		<p>{p.tagline}</p>
		<div class="actions">
			{#if live}<a class="go" href={live}>Check it out <Icon name="external" size={15} /></a>{/if}
			<a class="more" href="/projects/{p.slug}" aria-label="Read more about {p.title}">Read more <Icon name="arrow" size={15} /></a>
		</div>
	</div>
</article>

<style>
	.project {
		display: flex; flex-direction: column; height: 100%; overflow: hidden; text-decoration: none;
		transition: transform 300ms cubic-bezier(.2,.7,.2,1), border-color 300ms, box-shadow 300ms;
	}
	.project::before {
		content: ''; position: absolute; inset: 0; z-index: 3; pointer-events: none; opacity: 0; transition: opacity 300ms;
		background: radial-gradient(380px circle at var(--x, 50%) var(--y, 50%), color-mix(in srgb, var(--tone) 14%, transparent), transparent 60%);
	}
	.project:hover::before { opacity: 1; }
	.project:hover, .project:focus-within {
		transform: translateY(-4px);
		border-color: color-mix(in srgb, var(--tone) 50%, var(--line));
		box-shadow: 0 24px 60px -28px color-mix(in srgb, var(--tone) 60%, transparent);
	}
	.project { container-type: inline-size; }
	.shot { position: relative; z-index: 4; aspect-ratio: 16 / 10; overflow: hidden; border-bottom: 1px solid var(--line); background: var(--tone) padding-box; isolation: isolate; }
	.art, video { position: absolute; inset: 0; width: 100%; height: 100%; }
	.art { display: grid; place-items: center; overflow: hidden; transition: opacity 450ms, transform 700ms cubic-bezier(.2,.7,.2,1), filter 450ms; }
	video { object-fit: cover; opacity: 0; transform: scale(1.04); transition: opacity 180ms, transform 600ms cubic-bezier(.2,.7,.2,1); }
	.playing video { opacity: 1; transform: none; }
	.playing .art { opacity: 0; transform: scale(1.06); transition-duration: 180ms, 600ms, 180ms; }
	.icon { position: relative; z-index: 2; width: 27%; border-radius: 23%; box-shadow: 0 18px 30px -10px #08021599, 0 2px 4px #0003; }
	.icon.pixel { image-rendering: pixelated; }
	@supports (animation-timeline: view()) {
		.project { view-timeline: --card; }
		.icon { animation: float linear both; animation-timeline: --card; }
	}
	@keyframes float { from { translate: 0 -14%; } to { translate: 0 14%; } }

	/* Each tile borrows something from the product itself. */
	.lastpeek .art { background: radial-gradient(circle at 26% 12%, #fff3d1, transparent 52%), linear-gradient(150deg, #ffb48f, #ff5b53); }
	.bubble { position: absolute; border-radius: 22px 22px 22px 6px; background: #fff8; box-shadow: inset 0 0 0 1px #fff9; animation: bob 6s ease-in-out infinite alternate; }
	.bubble::after { content: ''; position: absolute; left: 14%; right: 30%; top: 40%; height: 9%; border-radius: 9px; background: #ff6a5a40; box-shadow: 0 300% 0 #ff6a5a30; }
	.bubble.one { width: 34%; height: 26%; left: 7%; top: 14%; rotate: -6deg; }
	.bubble.two { width: 28%; height: 22%; right: 6%; top: 52%; border-radius: 22px 22px 6px 22px; background: #ffffff5c; animation-delay: -2s; }
	.bubble.three { width: 18%; height: 15%; right: 15%; top: 10%; opacity: .7; animation-delay: -4s; }
	@keyframes bob { to { transform: translateY(-8px); } }
	.lastpeek .icon { rotate: -7deg; }

	.rashun { --amp: #ff5a4a; --codex: #7b6cff; --copilot: #f1f0ff; }
	.rashun .art { background: radial-gradient(circle at 30% 60%, #6b4cff55, transparent 46%), linear-gradient(165deg, #100b2e, #241866 58%, #1c4a78); }
	.menubar { position: absolute; inset: 0 0 auto; z-index: 1; height: 11%; display: flex; align-items: center; justify-content: flex-end; gap: 2%; padding: 0 4%; background: #0b081f8c; backdrop-filter: blur(8px); border-bottom: 1px solid #ffffff14; font: 550 clamp(8px, 2.6cqw, 12px)/1 var(--body); color: #e9e7ff; }
	.menubar b { margin-left: 2%; font-weight: inherit; white-space: nowrap; }
	.mini { position: relative; display: grid; place-items: center; height: 66%; aspect-ratio: 1; border-radius: 50%; background: conic-gradient(var(--c) calc(var(--a) * 1%), #ffffff26 0); animation: drain var(--d) ease-in-out infinite alternate; }
	.mini::before { content: ''; position: absolute; inset: 2px; border-radius: 50%; background: #120d33; }
	.mini img { position: relative; width: 58%; border-radius: 50%; }
	.dropdown { position: absolute; left: 47%; right: 5%; top: 18%; display: grid; gap: 3cqw; padding: 5.5% 6%; border: 1px solid #ffffff24; border-radius: 12px; background: #120d33d9; backdrop-filter: blur(10px); box-shadow: 0 24px 40px -18px #000c; font: 600 clamp(8px, 2.5cqw, 11px)/1 var(--body); color: #e9e7ff; }
	.row p { display: flex; align-items: center; gap: 6px; margin: 0 0 7px; }
	.row img { width: 1.4em; border-radius: 50%; }
	.meter { display: block; height: 5px; border-radius: 9px; background: #ffffff14; overflow: hidden; }
	.meter i { display: block; height: 100%; width: calc(var(--a) * 1%); border-radius: inherit; background: var(--c); box-shadow: 0 0 8px var(--c); animation: fill var(--d) ease-in-out infinite alternate; }
	@property --a { syntax: '<number>'; inherits: true; initial-value: 0; }
	@keyframes drain { to { --a: var(--b); } }
	@keyframes fill { to { width: calc(var(--b) * 1%); } }
	.rashun .icon { width: 24%; position: absolute; left: 13%; top: 32%; }
	.rashun .row { animation: drain var(--d) ease-in-out infinite alternate; }

	.stoke .art { background: radial-gradient(circle at 50% 45%, #2bd56a55, transparent 62%), #08180f; }
	.graph { position: absolute; width: 118%; display: grid; grid-template-columns: repeat(22, 1fr); grid-template-rows: repeat(7, auto); grid-auto-flow: column; gap: .6%; rotate: -10deg; }
	.graph i { aspect-ratio: 1; border-radius: 22%; background: color-mix(in srgb, #39d353 calc(var(--l) * 22%), #12261a); }

	.homestagedit-mobile .art { background: radial-gradient(circle at 50% 45%, #fffdf8, transparent 60%), linear-gradient(160deg, #f4eee2, #e9e3d3 55%, #d3d5c1); }
	.plan { position: absolute; inset: 0; width: 100%; height: 100%; opacity: .32; animation: pan 30s ease-in-out infinite alternate; }
	.walls path { fill: none; stroke: #6d765d; stroke-width: 3; stroke-linecap: square; }
	.furniture * { fill: none; stroke: #6d765d; stroke-width: 1.2; opacity: .7; }
	@keyframes pan { from { transform: scale(1.08) translate(-2%, 1%); } to { transform: scale(1.08) translate(2%, -1%); } }
	.homestagedit-mobile .icon { box-shadow: 0 22px 34px -12px #3d4430a0, 0 2px 4px #0002; }

	.homestagedit-api .art { background: radial-gradient(circle at 50% 50%, #f5a62333, transparent 38%), linear-gradient(165deg, #17130e, #201810 60%, #2a1d0c); }
	.flow { position: absolute; inset: 0; width: 100%; height: 100%; transform-origin: 50% 0; transition: transform 500ms cubic-bezier(.2,.7,.2,1); }
	.wire { fill: none; stroke: #f5a62359; stroke-width: 1.2; stroke-dasharray: 3 4; }
	.node rect { fill: #ffffff0d; stroke: #ffffff2b; }
	.node circle { fill: #f5a623; }
	.node.store circle { fill: #9fcf8f; }
	.node text { font: 500 10px var(--mono); fill: #eee4d2; }
	.packet { fill: #ffc861; filter: drop-shadow(0 0 3px #f5a623); }
	.packet.back { fill: #b6e3a4; filter: drop-shadow(0 0 3px #9fcf8f); }
	.log { position: absolute; inset: auto 4% 0; z-index: 3; height: 42%; overflow: hidden; border: 1px solid #ffffff1f; border-bottom: 0; border-radius: 12px 12px 0 0; background: #0d0a07f0; translate: 0 104%; transition: translate 420ms cubic-bezier(.2,.8,.2,1); mask: linear-gradient(transparent, #000 24%); }
	.lines { animation: scroll 9s linear infinite; animation-play-state: paused; }
	.lines p { display: grid; grid-template-columns: 3.6em 1fr auto 4.2em; gap: 10px; margin: 0; padding: 3px 14px; font: 0.68rem/1.5 var(--mono); color: #d8ccb6; white-space: nowrap; }
	.lines span { overflow: hidden; text-overflow: ellipsis; }
	.lines b { color: #ffc861; font-weight: 600; }
	.lines i { font-style: normal; color: #9fcf8f; }
	.lines em { font-style: normal; color: #8f8576; text-align: right; }
	@keyframes scroll { to { translate: 0 -50%; } }
	.playing .log { translate: 0 0; }
	.playing .lines { animation-play-state: running; }
	.playing .flow { transform: translateY(-14%) scale(.82); }
	.homestagedit-api .icon { width: 25%; transition: transform 500ms cubic-bezier(.2,.7,.2,1); box-shadow: 0 0 50px #f5a62355, 0 18px 30px -10px #000; }
	.homestagedit-api.playing .art { opacity: 1; transform: none; }
	.homestagedit-api.playing .icon { transform: translateY(-36%) scale(.82); }

	.the-last-light .art { background: radial-gradient(circle at 56% 18%, #ff2a1f70, transparent 32%), linear-gradient(#0000, #0a0505d0), url('/projects/motion/tll-bg.webp') center / cover #140c0a; }
	.the-last-light .icon { border-radius: 10%; box-shadow: 0 0 0 3px #3b1b16, 0 0 60px #ff3b2a80, 0 18px 30px -10px #000; }


	@media (prefers-reduced-motion: reduce) { .bubble, .mini, .row, .meter i, .plan, .lines { animation: none; } }

	.body { display: flex; flex-direction: column; flex: 1; padding: 18px 20px 20px; }
	.meta { display: flex; justify-content: space-between; gap: 12px; }
	.actions { display: flex; align-items: center; gap: 8px; margin-top: auto; padding-top: 18px; }
	.actions a { position: relative; display: inline-flex; align-items: center; gap: 7px; height: 36px; padding: 0 14px; border-radius: 9px; font-size: .86rem; font-weight: 600; text-decoration: none; white-space: nowrap; transition: background-color 240ms ease, border-color 240ms ease, color 240ms ease, box-shadow 280ms ease; }
	.actions :global(svg) { transition: translate 320ms cubic-bezier(.2,.8,.2,1); }
	.go { z-index: 6; background: color-mix(in srgb, var(--tone) 88%, white); color: #0b0c14; }
	.go:hover { box-shadow: 0 8px 26px -6px color-mix(in srgb, var(--tone) 70%, transparent); }
	.go:hover :global(svg) { translate: 2px -2px; }
	.more { z-index: 5; color: var(--muted); border: 1px solid var(--line-strong); }
	/* Read more stretches over the whole card, so a click anywhere but "Check it out" opens the write-up. */
	.more::after { content: ''; position: absolute; inset: -999px; }
	.project { isolation: isolate; }
	.project:hover .more { color: var(--text); border-color: color-mix(in srgb, var(--tone) 55%, var(--line-strong)); }
	.project:hover .more :global(svg) { translate: 3px 0; }
	.kind { font: 0.74rem var(--mono); color: var(--faint); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	h3 { font-size: 1.4rem; margin: 12px 0 6px; }
	.body > p { margin: 0; color: var(--muted); font-size: 0.95rem; }
</style>
