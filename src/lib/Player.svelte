<script lang="ts">
	// A film player with our own controls. It starts muted as a preview when its slide shows;
	// "Play with sound" restarts it from the top with audio. The button works while the film is
	// still loading: it shows a spinner, remembers the tap, and starts with sound once it can play.
	let { src, poster, alt, active = true }: { src: string; poster?: string; alt: string; active?: boolean } = $props();

	let video = $state<HTMLVideoElement>();
	let root = $state<HTMLElement>();
	let paused = $state(true);
	let muted = $state(true);
	let preview = $state(true);
	// Unset until the film moves: writing 0 to currentTime would swap the poster for the first frame.
	let position = $state<number>();
	const time = $derived(position ?? 0);
	let duration = $state(0);
	let buffered = $state(0);
	let idle = $state(false);
	let scrubbing = $state(false);
	let full = $state(false);
	let loading = $state(true);
	let pending = $state(false);
	let timer: ReturnType<typeof setTimeout>;

	const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
	$effect(() => {
		if (!video) return;
		if (active && preview && !reduced()) video.play().catch(() => {});
		else if (!active) video.pause();
	});

	function wake() {
		idle = false;
		clearTimeout(timer);
		timer = setTimeout(() => { if (!paused && !scrubbing) idle = true; }, 2200);
	}
	function withSound() {
		if (!video) return;
		preview = false;
		// Set on the element too, because phones only allow sound that starts within the tap.
		muted = video.muted = false;
		pending = true;
		video.currentTime = 0;
		video.play().then(() => { if (!video?.paused) pending = false; }, () => { pending = false; });
		wake();
	}
	function toggle() {
		if (!video) return;
		if (preview) return withSound();
		if (video.paused) video.play().catch(() => {}); else video.pause();
		wake();
	}
	function mute() {
		if (!video) return;
		preview = false;
		muted = !muted;
		wake();
	}
	function fullscreen() {
		wake();
		if (document.fullscreenElement) document.exitFullscreen();
		else if (root?.requestFullscreen) root.requestFullscreen().catch(() => {});
		// iPhones can't put our controls in full screen, only the video itself.
		else (video as any)?.webkitEnterFullscreen?.();
	}
	// On a touch screen, the first tap brings hidden controls back instead of pausing.
	let revealing = false;
	function press(e: PointerEvent) {
		revealing = idle && e.pointerType !== 'mouse';
		wake();
	}
	function seekTo(e: PointerEvent, bar: HTMLElement) {
		if (!video || !duration) return;
		const r = bar.getBoundingClientRect();
		video.currentTime = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * duration;
		position = video.currentTime;
	}
	function scrub(node: HTMLElement) {
		const down = (e: PointerEvent) => {
			if (preview) { preview = false; muted = video!.muted = false; video!.play().catch(() => {}); }
			scrubbing = true; node.setPointerCapture(e.pointerId); seekTo(e, node);
		};
		const move = (e: PointerEvent) => { if (scrubbing) seekTo(e, node); };
		const up = () => { scrubbing = false; wake(); };
		node.addEventListener('pointerdown', down);
		node.addEventListener('pointermove', move);
		node.addEventListener('pointerup', up);
		node.addEventListener('pointercancel', up);
		return { destroy() { node.removeEventListener('pointerdown', down); node.removeEventListener('pointermove', move); node.removeEventListener('pointerup', up); node.removeEventListener('pointercancel', up); } };
	}
	function keys(e: KeyboardEvent) {
		const k = e.key.toLowerCase();
		if (k === ' ' || k === 'k') { e.preventDefault(); e.stopPropagation(); toggle(); }
		else if (k === 'm') { e.stopPropagation(); mute(); }
		else if (k === 'f') { e.stopPropagation(); fullscreen(); }
	}
	const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
</script>

<svelte:document onfullscreenchange={() => (full = document.fullscreenElement === root)} />

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="player" class:idle class:paused class:preview class:full bind:this={root} onpointerdown={press} onpointermove={wake} onkeydown={keys}>
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_media_has_caption -->
	<video bind:this={video} {src} {poster} playsinline bind:muted loop={preview} preload="metadata" aria-label={alt}
		bind:paused bind:currentTime={position} bind:duration
		onprogress={() => { if (video?.buffered.length) buffered = video.buffered.end(video.buffered.length - 1); }}
		onended={() => { wake(); }}
		onloadstart={() => (loading = true)} onwaiting={() => (loading = true)}
		oncanplay={() => (loading = false)} onplaying={() => { loading = false; pending = false; }}
		ontimeupdate={() => { if (pending && !video?.paused && video!.currentTime > 0.05) { pending = false; loading = false; } }}
		onclick={() => { if (!revealing) toggle(); }}></video>

	{#if preview || pending}
		<button class="sound" class:busy={loading} onclick={withSound} aria-busy={loading}>
			<span class="disc" aria-hidden="true">
				<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg>
				<i class="ring"></i>
			</span>
			<span class="label">{pending ? 'Starting with sound' : 'Play with sound'}</span>
		</button>
	{:else}
		{#if loading && !paused}<span class="spin" aria-label="Loading"></span>{/if}
		<button class="big" aria-label="Play" onclick={toggle} tabindex="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg></button>
		<div class="bar">
			<button class="ctl" aria-label={paused ? 'Play' : 'Pause'} onclick={toggle}>
				<svg viewBox="0 0 24 24" aria-hidden="true">{#if paused}<path d="M8 5.5v13l11-6.5z" />{:else}<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />{/if}</svg>
			</button>
			<div class="track" role="slider" tabindex="0" aria-label="Seek" aria-valuemin={0} aria-valuemax={Math.round(duration)} aria-valuenow={Math.round(time)} aria-valuetext={clock(time)}
				onkeydown={(e) => { if (!video) return; if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); video.currentTime += 5; } if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); video.currentTime -= 5; } }}
				use:scrub>
				<div class="rail"><i class="buf" style="scale: {duration ? buffered / duration : 0} 1"></i><i class="fill" style="scale: {duration ? time / duration : 0} 1"></i></div>
				<i class="knob" style="left: {duration ? (time / duration) * 100 : 0}%"></i>
			</div>
			<span class="time">{clock(time)} <span>/ {clock(duration)}</span></span>
			<button class="ctl" aria-label={muted ? 'Unmute' : 'Mute'} onclick={mute}>
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />{#if muted}<path class="line" d="m16 9.5 5 5m0-5-5 5" />{:else}<path class="line" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />{/if}</svg>
			</button>
			<button class="ctl" aria-label={full ? 'Exit full screen' : 'Full screen'} onclick={fullscreen}>
				<svg viewBox="0 0 24 24" aria-hidden="true"><path class="line" d={full ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5' : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'} /></svg>
			</button>
		</div>
	{/if}
</div>

<style>
	.player { position: absolute; inset: 0; color: #fff; }
	.player.full { background: #000; }
	video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; cursor: pointer; }
	.player.idle, .player.idle video { cursor: none; }
	svg { width: 20px; height: 20px; fill: currentColor; }
	svg .line { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

	.sound { position: absolute; left: 18px; bottom: 18px; display: inline-flex; align-items: center; gap: 12px; padding: 7px 18px 7px 7px; border-radius: 99px; white-space: nowrap; font: 600 .92rem var(--body, inherit); color: #fff; background: #0a0b14a6; backdrop-filter: blur(14px) saturate(1.4); border: 1px solid #ffffff30; box-shadow: 0 14px 40px -12px #000c; transition: background 250ms, border-color 250ms; }
	.sound:hover { background: color-mix(in srgb, var(--tone, var(--accent)) 55%, #0a0b14); border-color: #ffffff55; }
	.disc { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--tone, var(--accent)); }
	.disc { position: relative; }
	.disc svg { width: 14px; height: 14px; translate: 1px 0; }
	/* While the film loads, a ring spins round the play disc; the button still takes the tap. */
	.ring { position: absolute; inset: -4px; border-radius: 50%; border: 2px solid transparent; border-top-color: #fff; border-right-color: #ffffff80; opacity: 0; transition: opacity 250ms; }
	.busy .ring { opacity: 1; animation: spin .8s linear infinite; }
	.spin { position: absolute; inset: 0; margin: auto; width: 44px; height: 44px; border-radius: 50%; border: 3px solid #ffffff30; border-top-color: #fff; animation: spin .8s linear infinite; pointer-events: none; }
	@keyframes spin { to { rotate: 1turn; } }
	@media (prefers-reduced-motion: reduce) { .busy .ring, .spin { animation-duration: 2.4s; } }

	.big { position: absolute; inset: 0; margin: auto; display: grid; place-items: center; width: 76px; height: 76px; border-radius: 50%; color: #fff; background: #0a0b14a6; backdrop-filter: blur(14px); border: 1px solid #ffffff30; opacity: 0; scale: .85; pointer-events: none; transition: opacity 250ms, scale 300ms cubic-bezier(.2,.7,.2,1); }
	.big svg { width: 30px; height: 30px; translate: 2px 0; }
	.paused:not(.preview) .big { opacity: 1; scale: 1; pointer-events: auto; }

	.bar { position: absolute; left: 14px; right: 14px; bottom: 14px; display: flex; align-items: center; gap: 6px; padding: 6px 10px 6px 6px; border-radius: 14px; background: #0a0b14b8; backdrop-filter: blur(16px) saturate(1.4); border: 1px solid #ffffff1f; transition: opacity 400ms, translate 400ms cubic-bezier(.2,.7,.2,1); }
	.idle .bar { opacity: 0; translate: 0 8px; pointer-events: none; }
	.ctl { display: grid; place-items: center; flex: none; width: 36px; height: 36px; padding: 0; border-radius: 10px; color: #fff; background: none; border: 0; transition: background 200ms; }
	.ctl:hover { background: #ffffff1a; }
	.track { position: relative; flex: 1; height: 28px; margin: 0 8px; cursor: pointer; touch-action: none; outline: none; }
	.rail { position: absolute; inset: 12px 0; border-radius: 4px; background: #ffffff26; overflow: hidden; transition: inset 200ms; }
	.track:hover .rail, .track:focus-visible .rail { inset: 11px 0; }
	.rail i { position: absolute; inset: 0; transform-origin: left; }
	.buf { background: #ffffff30; }
	.fill { background: var(--tone, var(--accent)); }
	.knob { position: absolute; top: 50%; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: #fff; box-shadow: 0 2px 8px #0008; scale: 0; transition: scale 200ms cubic-bezier(.2,.7,.2,1); }
	.track:hover .knob, .track:focus-visible .knob { scale: 1; }
	.track:focus-visible { box-shadow: 0 0 0 2px var(--tone, var(--accent)); border-radius: 6px; }
	.time { flex: none; font: 500 .8rem var(--mono); font-variant-numeric: tabular-nums; margin-right: 4px; }
	.time span { color: #ffffff80; }
	@media (pointer: coarse) { .ctl { width: 44px; height: 44px; } .track { height: 44px; } .rail, .track:hover .rail, .track:focus-visible .rail { inset: 20px 0; } .knob { scale: 1; } .bar { gap: 2px; padding: 2px 6px 2px 2px; } }
	@media (max-width: 560px) { .time span { display: none; } .sound { left: 10px; bottom: 10px; padding: 5px; gap: 0; } .sound .label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; } .disc { width: 26px; height: 26px; } .bar { left: 8px; right: 8px; bottom: 8px; } }
</style>
