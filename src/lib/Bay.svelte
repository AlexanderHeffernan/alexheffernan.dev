<script lang="ts">
	import Kelburn from './Kelburn.svelte';
	import Pohutukawa from './Pohutukawa.svelte';
	let { windowView = false } = $props();
	const bay = $props.id();
	const id = `${bay}-day`;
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
		<pattern id="{id}-town" width="86" height="43" patternUnits="userSpaceOnUse" patternTransform="rotate(-6)">
			<path fill="#c06373" d="M43 16l9-5h6v4l-5 2zm-38 14 4-3h11v4zm16 6 3-4h6v4zm41-28 7-4h7v3zM36 29l5-4h11v3zM53 39l9-6h8v6zM71 24l5-4h6v4z"/>
			<path fill="#ffc786" d="M44 16h4v3h-4zm9 0h2v3h-2zm-44 15h8v2H9zm29-2h6v3h-6zm35-5h5v2h-5zm-2-17h4v3h-4zm-43 17h3v2h-3zm29 1h3v3h-3zm21 11h4v2h-4z"/>
			<path fill="#f18b77" d="M2 7l3-2h4v2zm16 6 3-3h5v3zm10-9 2-2h6v2zM7 16l2-2h5v2z"/>
			<path fill="#ffda92" d="M3 8h3v2H3zm26-4h3v2h-3zM16 3h2v2h-2zm18 11h3v1h-3z"/>
		</pattern>
		<path id="{id}-gull" d="M0 0q11 -3 18 6Q22 -5 36 -6Q24 -2 19 11Q12 3 0 0"/>
		<path id="{id}-bank" d="M516 408l39-8 24-1 27-6 37-1 18-6-10-3-37 1 26-5 25-1 13-9 17-2 13-11 36-10 27-17 21-3 15-11 24-2 9-8 23-3 22-13 32-1 21 7 62-13v195l-175-4-73-23-64-3-25-12 54-2-26-8-48-4 41-5z"/>
	</defs>
	<path fill="url(#{id}-sky)" d="M0 -110H1000V368H0z"/>
	<ellipse cx="486" cy="279" rx="308" ry="192" fill="url(#{id}-halo)"/>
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
		<g fill="none" stroke="var(--light,#fffbc8)" stroke-width="1.6">
			<circle class="halo" cx="486" cy="267" r="62"/>
			<circle class="pulse" cx="486" cy="267" r="57"/>
		</g>
	<circle cx="486" cy="267" r="56" fill="var(--light,#fffbc8)"/>
	<g class="moon" fill="#8ab1e5" opacity=".4">
		<path d="M461 241l10-12 10 4 1 9 10 7-5 14-13 1-5 8-14-10zM504 222l16 10 4 12-9 5-14-8zM495 279l7-12 16 6 6 13-17 9z"/>
		<circle cx="446" cy="268" r="5"/><circle cx="485" cy="223" r="3"/><circle cx="489" cy="280" r="4"/>
	</g>
	<path fill="var(--gold,#ffb75e)" d="M170 264l311 11-192 2zm296 29 372-24-157 21zM310 202l127 7-70 1zM513 247l118-6-41 5z"/>
	<g fill="#291943"><use href="#{id}-gull" transform="translate(580 225) rotate(-9) scale(.8)"/><use href="#{id}-gull" transform="translate(627 239) scale(.52)"/><use href="#{id}-gull" transform="translate(610 204) scale(.42)"/></g>
</svg>
<svg data-depth="0.32" viewBox="0 0 1000 800" aria-hidden="true">
	<!-- The Remutakas, Eastbourne and Matiu / Somes Island. -->
	<path fill="var(--far,#c45b79)" d="M0 255l210 16 29-10 18 9 5-3 39 14 22-2 24 10 13-3 16 4 17-9 8 4 7-2 42 19 18-5 19 6 42-12 11 4 19-7 11 1 27-12 17 6 8-3 24 7 38-14 14 3 21-10 20 7 50-16 231 17v105H0z"/>
	<path fill="var(--ridge,#873e74)" d="M0 276l194 30 65-21 23 5 18-4 44 18 24-4 16 7 18-2 16 9 29 6 12 8 36-4 21-8 43-7 14-9 19 3 24-8 19 3 29-13 16 8 19-3 51 16 250-71v141H0z"/>
	<path fill="#4d3067" d="M0 286l185 37 41-12 29-1 17-7 19 10 18-2 25 10 46 5 17 11 49 7 13 10 54-6 44-13 32-4 21-12 22 2 32-16 31 9 36-6 27-9 27 6 215-39v108H0z"/>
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
	<use href="#{id}-bank" fill="#3c2c5f"/><use href="#{id}-bank" fill="url(#{id}-town)" opacity=".8"/>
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
	.pulse { visibility: var(--pulse,hidden); opacity: 0; transform-origin: 486px 267px; animation: invite 5s infinite; }
	@keyframes invite { 0%,30% { opacity: 0; } 35% { opacity: .9; transform: scale(1); } 64% { opacity: 0; transform: scale(1.61); } }
	.current { animation: drift 5s ease-in-out alternate infinite; }
	@keyframes drift { to { transform: translate(13px,1px); } }
	.ripple { animation: shimmer 2.7s ease-in-out infinite alternate; }
	@keyframes shimmer { from { opacity: .12; transform: translateX(-8px) scaleX(.65); } to { opacity: .97; transform: translateX(5px) scaleX(1.18); } }
	.moon { opacity: var(--moon,0); }
	.ferry { animation: sail 48s linear -14s infinite; }
	@keyframes sail { 0%,100% { opacity: 0; } 12%,84% { opacity: 1; } from { transform: translate(16px,-9px); } to { transform: translate(147px,-18px); } }
</style>
