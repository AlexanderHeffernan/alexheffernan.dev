<script lang="ts">
	// A project's cover: its screenshot when it has one, otherwise artwork drawn
	// from its accent colour and kind, so every card brings its own colour.
	let {
		title,
		slug,
		kind,
		accent = '#ff6e40',
		src,
		eager = false
	}: { title: string; slug: string; kind: string; accent?: string; src?: string; eager?: boolean } = $props();

	// Small deterministic random numbers from the slug, so artwork never changes between builds.
	const rand = $derived.by(() => {
		let h = 2166136261;
		for (const c of slug) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
		return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) % 10000) / 10000;
	});
	const motif = $derived(
		/game/i.test(kind) ? 'sparks' : /cli|crate/i.test(kind) ? 'terminal' : /api|website/i.test(kind) ? 'orbits' : 'window'
	);
	const sparks = $derived.by(() =>
		Array.from({ length: 46 }, () => ({ x: rand() * 640, y: 40 + rand() * 300, r: 0.8 + rand() * 2.6, o: 0.25 + rand() * 0.75 }))
	);
	const id = $derived(`c-${slug}`);
</script>

{#if src}
	<img {src} alt="{title} screenshot" width="1440" height="900" loading={eager ? 'eager' : 'lazy'} decoding="async" />
{:else}
	<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="{title} cover" style="--a: {accent}">
		<defs>
			<radialGradient id="{id}-g1" cx="78%" cy="18%" r="75%">
				<stop offset="0" stop-color={accent} stop-opacity="0.85" />
				<stop offset="0.55" stop-color={accent} stop-opacity="0.12" />
				<stop offset="1" stop-color={accent} stop-opacity="0" />
			</radialGradient>
			<radialGradient id="{id}-g2" cx="5%" cy="110%" r="70%">
				<stop offset="0" stop-color="#ff8a3d" stop-opacity="0.45" />
				<stop offset="1" stop-color="#ff8a3d" stop-opacity="0" />
			</radialGradient>
			<linearGradient id="{id}-line" x1="0" x2="1">
				<stop offset="0" stop-color="#fff" stop-opacity="0.05" />
				<stop offset="1" stop-color="#fff" stop-opacity="0.5" />
			</linearGradient>
		</defs>
		<rect width="640" height="400" fill="#0d1119" />
		<rect width="640" height="400" fill="url(#{id}-g1)" />
		<rect width="640" height="400" fill="url(#{id}-g2)" />

		{#if motif === 'sparks'}
			{#each sparks as s}<circle cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o * 0.8} />{/each}
		{:else if motif === 'terminal'}
			<g transform="translate(150 90)" font-family="ui-monospace, Menlo, monospace" font-size="22" fill="#fff">
				<rect width="340" height="200" rx="18" fill="#0b0e15" fill-opacity="0.72" stroke="#fff" stroke-opacity="0.14" />
				<text x="26" y="52" fill={accent}>$</text><text x="50" y="52" opacity="0.85">{slug.split('-')[0]}</text>
				<rect x="26" y="78" width="210" height="10" rx="5" opacity="0.22" />
				<rect x="26" y="102" width="150" height="10" rx="5" opacity="0.16" />
				<rect x="26" y="126" width="240" height="10" rx="5" opacity="0.12" />
				<rect x="26" y="152" width="12" height="22" fill={accent} class="blink" />
			</g>
		{:else if motif === 'orbits'}
			<g fill="none" stroke="url(#{id}-line)" transform="translate(320 200)">
				{#each [70, 130, 200, 280] as r, i}<circle {r} stroke-width={1.5 - i * 0.25} />{/each}
			</g>
			{#each [[390, 200], [320, 70], [190, 240], [500, 290], [110, 110]] as [cx, cy]}<circle {cx} {cy} r="5" fill={accent} />{/each}
		{:else}
			<g transform="translate(150 90) rotate(-3 180 118)">
				<rect width="360" height="236" rx="18" fill="#0b0e15" fill-opacity="0.7" stroke="#fff" stroke-opacity="0.14" />
				<path d="M0 18a18 18 0 0 1 18-18h324a18 18 0 0 1 18 18v22H0z" fill="#fff" fill-opacity="0.06" />
				{#each [22, 40, 58] as cx, i}<circle {cx} cy="20" r="5" fill={i === 0 ? accent : '#fff'} fill-opacity={i === 0 ? 1 : 0.25} />{/each}
				<rect x="24" y="66" width="130" height="146" rx="10" fill={accent} fill-opacity="0.22" />
				<rect x="170" y="66" width="166" height="12" rx="6" fill="#fff" fill-opacity="0.22" />
				<rect x="170" y="92" width="120" height="12" rx="6" fill="#fff" fill-opacity="0.14" />
				<rect x="170" y="118" width="146" height="12" rx="6" fill="#fff" fill-opacity="0.1" />
			</g>
		{/if}

	</svg>
{/if}

<style>
	img, svg { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; }
	.blink { animation: blink 1.1s steps(1) infinite; }
	@keyframes blink { 50% { opacity: 0; } }
</style>
