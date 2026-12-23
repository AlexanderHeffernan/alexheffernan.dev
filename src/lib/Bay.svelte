<script lang="ts">
	import Kelburn from './Kelburn.svelte';
	import Pohutukawa from './Pohutukawa.svelte';
	import { onMount } from 'svelte';
	let { windowView = false } = $props();
	// A gull beats its wings steadily, with a quicker downstroke than upstroke. The wings morph
	// between shapes that share one path structure, centred on the body.
	const wings = {
		glide: 'M-18 -3Q-7 -6 0 3Q4 -8 18 -9Q6 -5 1 8Q-6 0 -18 -3',
		up: 'M-15 -15Q-8 -9 0 3Q4 -10 15 -16Q6 -5 1 8Q-6 -5 -15 -15',
		down: 'M-16 8Q-8 1 0 3Q4 1 16 9Q6 3 1 8Q-6 4 -16 8'
	};
	const beat = [wings.up, wings.down, wings.up].join(';');
	let animate = $state(false);
	onMount(() => { animate = !matchMedia('(prefers-reduced-motion: reduce)').matches; });
	const bay = $props.id();
	const id = `${bay}-day`;

	// Oriental Bay's houses, stepping up the hill between its ridge line and the foreground slope.
	const ridge = [[516,408],[606,393],[661,386],[695,367],[744,346],[771,329],[807,315],[840,305],[885,289],[917,288],[938,295],[1000,282]];
	const slope = [[600,452],[627,448],[709,430],[741,411],[769,412],[810,388],[866,371],[887,378],[1000,350]];
	const at = (line: number[][], x: number) => {
		const i = Math.max(1, line.findIndex(([px]) => px >= x));
		const [[x0, y0], [x1, y1]] = [line[i - 1], line[i]];
		return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
	};
	const houses = Array.from({ length: 120 }, (_, i) => {
		const x = 560 + (i * 211.7) % 440;
		const top = at(ridge, x) + 4, bottom = at(slope, x) + 6;
		const depth = ((i * 0.618) % 1) ** .8;
		return { x, y: top + (bottom - top) * depth, s: .45 + depth * .75, wall: i % 3, lit: (i * 7) % 5 < 2, wide: i % 4 === 0, flip: i % 2 };
	}).sort((a, b) => a.y - b.y);
</script>

<div class="horizons">
{#each ['day', 'night'] as palette}
{@const id = `${bay}-${palette}`}
<div class="horizon {palette}">
<svg data-depth="0" viewBox="0 0 1000 800" aria-hidden="true">
	<defs>
		<linearGradient id="{id}-mist" x2="0" y2="1"><stop stop-color="var(--gold,#ff9273)" stop-opacity="0"/><stop offset="1" stop-color="var(--gold,#ffc180)" stop-opacity=".48"/></linearGradient>
		<linearGradient id="{id}-sky" x2="0" y2="1">
			<stop stop-color="#100e32"/><stop offset=".33" stop-color="var(--zenith,#593577)"/>
			<stop offset=".66" stop-color="var(--rose,#f95170)"/><stop offset="1" stop-color="var(--gold,#ffd486)"/>
		</linearGradient>
		<radialGradient id="{id}-halo"><stop stop-color="var(--light,#fffca3)"/><stop offset=".35" stop-color="var(--gold,#ffad3e)" stop-opacity=".85"/><stop offset="1" stop-color="var(--gold,#ff8e43)" stop-opacity="0"/></radialGradient>
		<linearGradient id="{id}-sea" x2="0" y2="1"><stop stop-color="var(--gold,#fc926c)"/><stop offset=".28" stop-color="var(--cloud,#cf6380)"/><stop offset=".64" stop-color="#58356f"/><stop offset="1" stop-color="#26214d"/></linearGradient>
		<radialGradient id="{id}-wake" cy=".12" r=".86" gradientTransform="translate(.21 0) scale(.58 1)"><stop stop-color="var(--light,#fff7ae)"/><stop offset=".32" stop-color="var(--gold,#ffad57)"/><stop offset="1" stop-color="var(--rose,#ff8665)" stop-opacity="0"/></radialGradient>
		<path id="{id}-bank" d="M516 408l39-8 24-1 27-6 37-1 18-6-10-3-37 1 26-5 25-1 13-9 17-2 13-11 36-10 27-17 21-3 15-11 24-2 9-8 23-3 22-13 32-1 21 7 62-13v195l-175-4-73-23-64-3-25-12 54-2-26-8-48-4 41-5z"/>
	</defs>
	<path fill="url(#{id}-sky)" d="M0 -110H1000V368H0z"/>
	<ellipse class="glow" cx="486" cy="279" rx="308" ry="192" fill="url(#{id}-halo)"/>
	{#each Array(56) as _, i}
		<circle cx={(i * 173) % 997} cy={40 + (i * i * 13) % 166} r={i % 4 === 0 ? 1.5 : .8} fill="#ffe8cb" opacity=".73"/>
	{/each}
	<g fill="var(--cloud,#ff8292)" opacity=".58">
		<path d="M0 73Q270 225 574 160Q431 184 317 163L390 165Q187 149 0 42zM1000 42Q813 164 558 196Q718 189 831 152L767 178Q899 155 1000 96z"/>
		<path d="M0 193Q145 263 455 235L368 233Q261 221 215 199L252 220Q108 191 0 125zM1000 182Q801 243 594 243L724 231L691 229Q849 215 1000 137z"/>
	</g>
	<path fill="var(--cloud,#ff9695)" d="M289 176q93 15 205 3l-47 8 64-3q-104 15-222-8m286 34q126-20 228-53l-64 26 28-4q-105 25-192 31M220 228l114 22 64-1-47 5 48 6q-107-9-179-32"/>
	<g fill="var(--light,#ffdda2)" opacity=".66">
		<path d="M199 204q128 46 232 31l-46 6 35 1-77 2zm349 56q93-10 170-40l-58 23 19-3zm-220-97q76 21 226 1-118 24-226-1zm214 34q89-12 155-33l-50 19 15-1z"/>
		<path d="M263 267l103 4-21-3 71 5-91 2zm284-108 116-27-51 16zm-246 33 76 12-34-2zm-32-40 44 12-37-6z"/>
	</g>
	<g class="body">
		<g fill="none" stroke="var(--light,#fffbc8)" stroke-width="2.2">
			<circle class="halo" cx="486" cy="267" r="64"/>
			<circle class="pulse" cx="486" cy="267" r="57"/>
			<circle class="pulse late" cx="486" cy="267" r="57"/>
		</g>
	<circle class="orb" cx="486" cy="267" r="56" fill="var(--light,#fffbc8)"/>
	<g class="moon" fill="#8ab1e5" opacity=".4">
		<path d="M461 241l10-12 10 4 1 9 10 7-5 14-13 1-5 8-14-10zM504 222l16 10 4 12-9 5-14-8zM495 279l7-12 16 6 6 13-17 9z"/>
		<circle cx="446" cy="268" r="5"/><circle cx="485" cy="223" r="3"/><circle cx="489" cy="280" r="4"/>
	</g>
	</g>
	<!-- The other palette's sun or moon, which sets in this sky while this one rises. -->
	<g class="leaving">
		{#if palette === 'night'}
			<circle cx="486" cy="267" r="56" fill="#fffbc8"/>
		{:else}
			<circle cx="486" cy="267" r="56" fill="#d0fbff"/>
			<g fill="#8ab1e5" opacity=".36">
				<path d="M461 241l10-12 10 4 1 9 10 7-5 14-13 1-5 8-14-10zM504 222l16 10 4 12-9 5-14-8zM495 279l7-12 16 6 6 13-17 9z"/>
				<circle cx="446" cy="268" r="5"/><circle cx="485" cy="223" r="3"/><circle cx="489" cy="280" r="4"/>
			</g>
		{/if}
	</g>
	<path fill="var(--gold,#ffb75e)" d="M170 264l311 11-192 2zm296 29 372-24-157 21zM310 202l127 7-70 1zM513 247l118-6-41 5z"/>
	<!-- Gulls cross the bay on the breeze, beating steadily. -->
	<g fill="#291943">
		{#each [[580, 225, -9, .8, 0, 1.12], [627, 239, 0, .52, -.43, .98], [610, 204, 0, .42, -.71, .9], [300, 180, 6, .36, -.23, 1.05]] as [x, y, r, k, d, t]}
			<g class="flight" style="animation-delay:{d * 21 - 14}s"><g transform="translate({x} {y}) rotate({r}) scale({k})"><g>
				{#if animate}<animateTransform attributeName="transform" type="translate" dur="{t}s" begin="{d}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.42;1" keySplines=".4 0 .6 1;.4 0 .6 1" values="0 1.2;0 -1.6;0 1.2"/>{/if}
				<path d={wings.glide}>{#if animate}<animate attributeName="d" dur="{t}s" begin="{d}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.42;1" keySplines=".5 0 .7 1;.3 0 .5 1" values={beat}/>{/if}</path>
			</g></g></g>
		{/each}
	</g>
</svg>
<svg data-depth="0.32" viewBox="0 0 1000 800" aria-hidden="true">
	<!-- The Remutakas, Eastbourne and Matiu / Somes Island. -->
	<path fill="var(--far,#c45b79)" d="M0 252C10.0 250.5 40.0 243.8 60 243C80.0 242.2 98.3 248.2 120 247C141.7 245.8 168.3 236.5 190 236C211.7 235.5 231.7 242.0 250 244C268.3 246.0 283.3 245.0 300 248C316.7 251.0 333.3 257.3 350 262C366.7 266.7 383.3 272.0 400 276C416.7 280.0 433.3 283.8 450 286C466.7 288.2 483.3 289.7 500 289C516.7 288.3 533.3 285.8 550 282C566.7 278.2 583.3 271.3 600 266C616.7 260.7 633.3 254.2 650 250C666.7 245.8 683.3 244.0 700 241C716.7 238.0 733.3 232.5 750 232C766.7 231.5 781.7 235.5 800 238C818.3 240.5 841.7 246.2 860 247C878.3 247.8 893.3 242.2 910 243C926.7 243.8 945.0 251.2 960 252C975.0 252.8 993.3 248.7 1000 248v105H0z"/>
	<path fill="var(--ridge,#873e74)" d="M0 271C11.7 270.2 46.7 265.0 70 266C93.3 267.0 118.3 276.0 140 277C161.7 278.0 180.0 270.7 200 272C220.0 273.3 240.0 282.3 260 285C280.0 287.7 298.3 285.8 320 288C341.7 290.2 368.3 295.5 390 298C411.7 300.5 428.3 301.7 450 303C471.7 304.3 496.7 306.3 520 306C543.3 305.7 568.3 302.0 590 301C611.7 300.0 628.3 302.0 650 300C671.7 298.0 696.7 291.8 720 289C743.3 286.2 768.3 285.2 790 283C811.7 280.8 830.0 278.2 850 276C870.0 273.8 891.7 271.7 910 270C928.3 268.3 945.0 267.0 960 266C975.0 265.0 993.3 264.3 1000 264v141H0z"/>
	<path fill="#4d3067" d="M0 292C16.7 293.3 68.3 297.2 100 300C131.7 302.8 163.3 306.8 190 309C216.7 311.2 236.7 311.5 260 313C283.3 314.5 303.3 316.3 330 318C356.7 319.7 391.7 321.5 420 323C448.3 324.5 473.3 327.2 500 327C526.7 326.8 556.7 322.3 580 322C603.3 321.7 616.7 325.7 640 325C663.3 324.3 693.3 320.7 720 318C746.7 315.3 773.3 311.7 800 309C826.7 306.3 855.0 304.0 880 302C905.0 300.0 930.0 298.3 950 297C970.0 295.7 991.7 294.5 1000 294v108H0z"/>
	<path fill="url(#{id}-mist)" d="M0 303h1000v53H0z"/>
	<path fill="url(#{id}-sea)" d="M0 355h1000v162H0z"/>
	<path fill="url(#{id}-wake)" d="M367 355h238v120H367z"/>
	<path fill="#422858" opacity=".46" d="M0 355h415l-76 3 16 2-62 4 39 5-187 13zM548 355h330v60l-344-46 91-2-53-5 37-2z"/>
</svg>
</div>
{/each}
</div>
<svg data-depth="0.32" viewBox="0 0 1000 800" aria-hidden="true">
	{#each Array(5) as _,layer}
		<g class="current" style="animation-delay:-{layer*1.7}s" fill={layer%2?'#352453':'var(--light,#ffc88f)'} opacity={layer%2?.35:.24}>
			{#each Array(22) as _,i}
				{@const n = i*5+layer}
				<path transform="translate({224+n*173%436} {357+n*n*.008}) scale({.24+n%7*.09} {.23+n*.009})" d="M0 0q19-3 40-1l27 1-30 1-6 1z"/>
			{/each}
		</g>
	{/each}
	{#each Array(35) as _, i}
		<path class="ripple" style="animation-delay:-{i*.73}s" fill="var(--light,#fff6ac)" transform-origin="486px 355px" d="M{486-18-i*.48+Math.sin(i*47)*i*.73} {356+i*1.3+i*i*.044}q{10+i%13} -1.8 29 -.6l{6+i%5*6} .5-19 1.1-7 .8z"/>
	{/each}
	<path fill="#563362" d="M228 369l18-3 11-4 8-1 5-3 6 1 13-1 5 5 18 3 6 3zM513 355l72-8 10-5 31-2 66-26 53 54z"/>
	<path fill="var(--light,#ffd89d)" opacity=".64" d="M524 356l63-4 12 2 34-1-5 2-41-1zM380 355l34-2 21 2zM238 370l50-2 34 2z"/>
	<use href="#{id}-bank" fill="#3c2c5f"/>
	<clipPath id="{id}-hill"><use href="#{id}-bank"/></clipPath>
	<g clip-path="url(#{id}-hill)">
		{#each houses as h}
			<g transform="translate({h.x.toFixed(1)} {h.y.toFixed(1)}) scale({h.flip ? -h.s : h.s} {h.s})">
				<path fill="#24183f" opacity=".5" d="M-8 8h18l-3 3H-8z"/>
				<path fill={['var(--far,#c45b79)','var(--ridge,#a24c78)','var(--cloud,#d77486)'][h.wall]} d="M-7 0h{h.wide ? 17 : 13}v9H-7z"/>
				<path fill="var(--shadow,#5b2b4c)" d="M-8.5 .5 -.5-6.5 7.5.5z{h.wide ? 'M5 0l4-4h3v4' : ''}"/>
				<path fill={h.lit ? '#ffd48e' : 'var(--shadow,#6e3a58)'} d="M-4 2.8h3v3h-3zm6 0h3v3H2z"/>
			</g>
		{/each}
	</g>
	<path fill="#211d47" d="M627 448l82-18 32-19 28 1 41-24 56-17 21 7 113-28v172H603z"/>
	<path fill="var(--light,#ffce94)" opacity=".71" d="M517 409l39-8 24-1 26-6 38-1 18-6-17 8-34 1-29 6-22 1z"/>
	<g class="ferry">
		<path fill="var(--light,#ffefc4)" opacity=".63" d="M366 410l-39-1 21 3-41 2 63-1 7 2 49-4z"/>
		<path fill="#ffdeaa" d="M368 406l32-2 22-1-6-3h-4v-5h-3v4h-13v-6h-5v6h-5v-2h-4v5h-11zM355 412h64l-38 2z"/>
		<path fill="#322046" d="M365 405h61l-7 5h-48zm11-3h38v1h-38zm15-10h5v4h-5z"/>
	</g>
</svg>
{#if !windowView}
	<svg data-depth=".92" viewBox="0 0 1000 800" aria-hidden="true"><Kelburn /></svg>
{:else}
	<svg data-depth=".6" viewBox="0 0 1000 800" aria-hidden="true">
		<g transform="translate(8 -4)"><Pohutukawa /></g>
	</svg>
{/if}

<style>
	.horizons, .horizon { position: absolute; inset: 0; isolation: isolate; pointer-events: none; }
	.day { --zenith: initial; --cloud: initial; --rose: initial; --gold: initial; --light: initial; --far: initial; --ridge: initial; --moon: initial; }
	:global(html:not(.night)) .day, :global(html.night) .night { z-index: 1; }
	svg { position: absolute; inset: 0; width: 100%; height: 100%; transform-origin: 48.6% 44.375%; }
	.halo { opacity: var(--ring,0); transition: opacity .4s; }
	/* Until someone switches the theme, the sun or moon breathes and sends out rings to show it can be pressed. */
	.pulse { visibility: var(--pulse,hidden); opacity: 0; transform-origin: 486px 267px; animation: invite 3.4s cubic-bezier(.2,.6,.3,1) infinite; }
	.pulse.late { animation-delay: .55s; }
	@keyframes invite { 0% { opacity: 0; transform: scale(1); } 8% { opacity: 1; } 70%,100% { opacity: 0; transform: scale(1.95); } }
	.orb, .moon, .glow { transform-origin: 486px 267px; }
	:global(.discover) .orb, :global(.discover) .moon { animation: breathe 3.4s ease-in-out infinite; }
	:global(.discover) .glow { animation: bloom 3.4s ease-in-out infinite; }
	@keyframes breathe { 0%,100% { transform: scale(1); } 12% { transform: scale(1.045); } 40% { transform: scale(.99); } }
	@keyframes bloom { 0%,100% { opacity: .8; } 14% { opacity: 1; } }
	@media (prefers-reduced-motion: reduce) { .pulse, :global(.discover) .orb, :global(.discover) .moon, :global(.discover) .glow { animation: none; } }
	/* After a click the old sun or moon sinks below the hills and the new one drops in from the top,
	   so the two move the same way, like one cycle, in step with the colour wave. */
	.body, .leaving, .glow { transform-box: view-box; }
	.leaving { opacity: 0; }
	:global(html.night :is(.scene, .studio):not(.discover)) .night .body, :global(html:not(.night) :is(.scene, .studio):not(.discover)) .day .body { animation: rise 1.3s cubic-bezier(.3,.6,.25,1) both; }
	:global(html.night :is(.scene, .studio):not(.discover)) :is(.day .body, .night .leaving), :global(html:not(.night) :is(.scene, .studio):not(.discover)) :is(.night .body, .day .leaving) { animation: set .85s cubic-bezier(.5,0,.75,.4) both; }
	:global(html.night :is(.scene, .studio):not(.discover)) .night .glow, :global(html:not(.night) :is(.scene, .studio):not(.discover)) .day .glow { animation: dawn 1.3s cubic-bezier(.3,.6,.25,1) both; }
	@keyframes rise { 0% { transform: translateY(var(--y0, -400px)); } 12% { transform: translateY(var(--y1, -400px)); } }
	@keyframes set { from { opacity: var(--o0, 1); transform: translateY(var(--y0, 0px)); } 85% { opacity: 1; } to { opacity: 0; transform: translateY(190px); } }
	@keyframes dawn { 0% { opacity: var(--o0, 0); transform: translateY(var(--y0, -240px)); } 12% { opacity: var(--o1, 0); transform: translateY(var(--y1, -240px)); } }
	/* On a quick second click, the outgoing glow eases back from where it was and a setting body keeps sinking,
	   instead of snapping while that sky is still on screen. */
	:global(html.night :is(.scene, .studio):not(.discover)) .day .glow, :global(html:not(.night) :is(.scene, .studio):not(.discover)) .night .glow { animation: settle .6s ease-out both; }
	:global(html.night :is(.scene, .studio):not(.discover)) .day .leaving, :global(html:not(.night) :is(.scene, .studio):not(.discover)) .night .leaving { animation: sink .6s ease-in both; }
	@keyframes settle { from { opacity: var(--o0, 1); transform: translateY(var(--y0, 0px)); } }
	@keyframes sink { from { opacity: var(--o0, 0); transform: translateY(var(--y0, 190px)); } to { opacity: 0; transform: translateY(190px); } }
	@media (prefers-reduced-motion: reduce) { .body, .glow, .leaving { animation: none !important; } }
	.flight { animation: glide 46s linear infinite; }
	@keyframes glide { 0% { opacity: 0; transform: translate(-260px, 22px); } 8%, 88% { opacity: 1; } 50% { transform: translate(-20px, -14px); } 100% { opacity: 0; transform: translate(240px, 8px); } }
	@media (prefers-reduced-motion: reduce) { .flight { animation: none; } }
	.current { animation: drift 5s ease-in-out alternate infinite; }
	@keyframes drift { to { transform: translate(13px,1px); } }
	.ripple { animation: shimmer 2.7s ease-in-out infinite alternate; }
	@keyframes shimmer { from { opacity: .12; transform: translateX(-8px) scaleX(.65); } to { opacity: .97; transform: translateX(5px) scaleX(1.18); } }
	.moon { opacity: var(--moon,0); }
	.ferry { animation: sail 48s linear -14s infinite; }
	@keyframes sail { 0%,100% { opacity: 0; } 12%,84% { opacity: 1; } from { transform: translate(16px,-9px); } to { transform: translate(147px,-18px); } }
</style>
