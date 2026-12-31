<script lang="ts">
	import Mark from './Mark.svelte';
</script>

<div class="intro" role="progressbar" aria-label="Loading portfolio">
	<div class="light">
	<svg viewBox="0 0 400 200" aria-hidden="true">
		<defs>
			<radialGradient id="first-light">
				<stop stop-color="var(--light,#fff1a7)"/><stop offset=".24" stop-color="var(--gold,#ffa058)"/>
				<stop offset=".5" stop-color="var(--rose,#ee4868)" stop-opacity=".68"/>
				<stop offset="1" stop-color="var(--zenith,#763786)" stop-opacity="0"/>
			</radialGradient>
		</defs>
		<ellipse cx="200" cy="105" rx="195" ry="95" fill="url(#first-light)"/>
		<clipPath id="headlands"><path d="M0 0h400v105H0z"/></clipPath>
		<g clip-path="url(#headlands)"><circle class="sun" cx="200" cy="80" r="30" fill="var(--light,#fffac1)"/></g>
		<path fill="var(--light,#ffcf89)" opacity=".63" d="M91 66l82 6-29 1zm135 13 91-16-54 13 9-3zM145 54l39 6-9 1z"/>
		<path fill="var(--far,#af4662)" d="M62 102l54-11 13 4 20-5 16 7 11-2 17 6 22-9 6 1 22-10 12 2 8-4 22 10 18 2 35 14H62z"/>
		<path fill="#33204d" d="M22 92l65-9 14 4 10-2 9 4 18 1 19 9 15-2 30 8 19-6 6 2 26-9 24-1 19-7 53 9 19 15H22z"/>
		<path fill="#07091a" d="M0 80l64-5 36 13 14 1 20 9 15 2 33 8h-55l44 5-23 1 23 3-59 5-47 12L0 162ZM400 62l-69 18-32 12-21 2-20 11-33 6 39 1-30 4 40 4 27 11 99 16Z"/>
		<g fill="var(--light,#fff4ae)">
			{#each Array(13) as _, i}
				<path class="wake" style="animation-delay:{-i*.43}s" d="M{170+i*1.8} {109+i*2+i*i*.2}l{55-i*3.4} -.6 -8 1.4 -7 .5z"/>
			{/each}
		</g>
	</svg>
	<div class="signature"><Mark /></div>
	</div>
</div>

<style>
	.intro { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; background: #07091a; touch-action: none; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .5s ease-in-out, visibility .5s; }
	.light { position: relative; width: min(480px, 96vw); translate: 0 16%; transform: scale(1.4); transition: transform .5s ease-in; }
	svg { width: 100%; display: block; mask-image: radial-gradient(ellipse 50% 43%, black 30%, transparent); }
	.signature { position: absolute; left: 50%; bottom: 81%; width: 18%; translate: -50% 0; }
	.signature :global(svg) { width: 100%; height: auto; display: block; overflow: visible; }
	/* Nothing scrolls behind the loading screen. The gutter keeps the page from shifting when it clears. */
	:global(html.starting) { overflow: hidden; scrollbar-gutter: stable; background: #07091a; }
	:global(.starting) .intro { visibility: visible; opacity: 1; pointer-events: auto; }
	:global(.starting) .light { transform: none; }
	:global(.starting) .sun { animation: dawn .75s cubic-bezier(.22,.58,.3,1) both; }
	.wake { transform-origin: 200px 110px; animation: shimmer 1.1s ease-in-out alternate infinite paused; }
	:global(.starting) .wake { animation-play-state: running; }
	@keyframes dawn { from { transform: translateY(46px); } }
	@keyframes shimmer { from { opacity: .24; transform: translateX(-6px) scaleX(.5); } to { transform: translateX(5px); } }
</style>
