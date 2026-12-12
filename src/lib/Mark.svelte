<svg width="44" height="44" viewBox="0 0 52 48" fill="none" aria-hidden="true">
	<g stroke="currentColor" stroke-width="4.6" stroke-linecap="round">
		<path pathLength="1" d="M4 40C15 27 30 5 34 5C38 5 22 42 31 41Q35 41 38 36" />
		<path pathLength="1" d="M5 31Q24 24 46 22" />
	</g>
	<circle cx="46" cy="36" r="3.5" fill="var(--accent)" />
</svg>

<style>
	path { stroke-dasharray: 1; animation: sign .8s ease-out; }
	:global(.signature) path:first-child { animation: sign .49s cubic-bezier(.42,0,.24,1) both; }
	:global(.signature) path:last-child { animation: sign .2s .44s ease-out both; }
	:global(.signature) circle { transform-origin: 46px 36px; animation: dot .16s .59s ease-out both; }
	@keyframes dot { from { transform: scale(0); } }
	circle { transition: transform .4s cubic-bezier(.2,.8,.3,1.7); }
	:global(a:hover) circle { transform: translateY(-6px); }
	@keyframes sign { from { stroke-dashoffset: 1; } }
</style>
