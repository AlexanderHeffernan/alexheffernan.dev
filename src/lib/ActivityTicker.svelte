<script lang="ts">
	// The live ticker from the 2026 site, refit: it types out what Alex is up to
	// on GitHub, one line at a time. Data comes from /activity.json after load.
	import { onMount } from 'svelte';
	import { getActivity, type Activity } from '#lib/activity.ts';

	type Line = { text: string; quote?: string; href?: string; bar?: Activity['languages'] };

	let lines = $state<Line[]>([]);
	let index = $state(0);
	let typed = $state(0);
	let typing = $state(true);

	function build(a: Activity | null): Line[] {
		const out: Line[] = [];
		if (a?.lastCommit) {
			out.push({ text: `${a.lastCommit.repo} / `, quote: a.lastCommit.message, href: a.lastCommit.url });
		}
		if (a?.languages.length) {
			out.push({ text: `This week / ${a.languages.map((l) => `${l.name} ${l.percent}%`).join(' · ')}`, bar: a.languages });
		}
		if (a?.streak && a.streak > 1) {
			out.push({ text: `${a.streak}-day streak${a.today ? ` · ${a.today} today` : ' · nothing yet today'}` });
		}
		if (a?.week) out.push({ text: `${a.week} contribution${a.week === 1 ? '' : 's'} this week` });
		if (!out.length) out.push({ text: '', quote: '@AlexanderHeffernan', href: 'https://github.com/AlexanderHeffernan' });
		return out;
	}

	const line = $derived(lines[index]);
	const full = $derived(line ? line.text + (line.quote ?? '') : '');
	// Split what's typed so far into the plain part and the linked commit message.
	const shownText = $derived(line ? line.text.slice(0, typed) : '');
	const shownQuote = $derived(line?.quote ? line.quote.slice(0, Math.max(0, typed - line.text.length)) : '');

	onMount(() => {
		// With reduced motion, lines appear whole and don't rotate.
		const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
		let timer: ReturnType<typeof setTimeout>;
		let disposed = false;
		const step = () => {
			if (!line) return;
			if (typed < full.length) {
				typed++;
				typing = true;
				timer = setTimeout(step, 28);
			} else if (lines.length > 1) {
				typing = false;
				timer = setTimeout(() => {
					index = (index + 1) % lines.length;
					typed = 0;
					step();
				}, 3200);
			}
		};
		lines = build(null);
		if (reduced) (typed = Infinity), (typing = false);
		else step();

		getActivity()
			.then((a) => {
				if (!a || disposed) return;
				// Restart with the live lines, starting with activity.
				clearTimeout(timer);
				lines = build(a);
				index = 0;
				typed = reduced ? Infinity : 0;
				if (!reduced) step();
			});
		return () => { disposed = true; clearTimeout(timer); };
	});
</script>

<p class="ticker" aria-live="off">
	{#if line}
		<span class="text">
			{shownText}{#if line.href && shownQuote}<a href={line.href} rel="noopener">{shownQuote}</a>{/if}
		</span>
		<span class="cursor" class:typing aria-hidden="true"></span>
		{#if line.bar && !typing}
			{@const sum = line.bar.reduce((t, l) => t + l.percent, 0)}
			<span class="bar" aria-hidden="true">{#each line.bar as l}<i style="flex:{l.percent / sum};background:{l.color ?? 'var(--accent)'}"></i>{/each}</span>
		{/if}
	{/if}
</p>

<style>
	.ticker {
		display: flex; align-items: center; gap: 10px; min-height: 1.6em; margin: 0; min-width: 0;
		font: 400 0.78rem/1.4 var(--mono); color: #b7b7c9;
	}
	.text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.text a { color: var(--text); text-decoration-color: rgb(var(--accent-rgb) / 0.5); }
	.text a:hover { color: var(--accent); }
	.cursor { flex: none; width: 0.6em; height: 1.1em; margin-left: -6px; background: var(--accent); animation: blink 1s steps(1) infinite; }
	.cursor.typing { animation: none; }
	.bar { flex: none; display: flex; gap: 2px; width: 64px; height: 6px; margin-left: 6px; border-radius: 3px; overflow: hidden; animation: grow .6s cubic-bezier(.2,.8,.2,1) both; transform-origin: left; }
	.bar i { min-width: 3px; }
	@keyframes grow { from { transform: scaleX(0); opacity: 0; } }
	@keyframes blink { 50% { opacity: 0; } }
</style>
