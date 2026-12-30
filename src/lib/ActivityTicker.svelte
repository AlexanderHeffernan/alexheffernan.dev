<script lang="ts">
	// The live ticker from the 2026 site, refit: it types out what Alex is up to
	// on GitHub, one line at a time. Data comes from /activity.json after load.
	import { onMount } from 'svelte';
	import { getActivity, type Activity } from '#lib/activity.ts';

	type Part = { text: string; href?: string };
	type Line = { parts: Part[]; bar?: Activity['languages'] };

	let lines = $state<Line[]>([]);
	let index = $state(0);
	let typed = $state(0);
	let typing = $state(true);

	function build(a: Activity | null): Line[] {
		const out: Line[] = [];
		if (a?.lastCommit) {
			const { repo, repoUrl, message, url } = a.lastCommit;
			out.push({ parts: [{ text: 'Latest commit: ' }, { text: repo, href: repoUrl }, { text: ' / ' }, { text: message, href: url }] });
		}
		if (a?.languages.length) {
			out.push({ parts: [{ text: `This week's code: ${a.languages.map((l) => `${l.name} ${l.percent}%`).join(' · ')}` }], bar: a.languages });
		}
		if (a?.streak && a.streak > 1) {
			out.push({ parts: [{ text: `${a.streak}-day contribution streak` }] });
		}
		if (a?.week) out.push({ parts: [{ text: `${a.week} contribution${a.week === 1 ? '' : 's'} this week` }] });
		if (!out.length) out.push({ parts: [{ text: '@AlexanderHeffernan', href: 'https://github.com/AlexanderHeffernan' }] });
		return out;
	}

	const line = $derived(lines[index]);
	const length = $derived(line ? line.parts.reduce((n, p) => n + p.text.length, 0) : 0);
	// What's typed so far, part by part, so links work while the line is still typing.
	const shown = $derived.by(() => {
		let left = typed;
		return (line?.parts ?? []).map((p) => {
			const text = p.text.slice(0, Math.max(0, left));
			left -= p.text.length;
			return { ...p, text };
		}).filter((p) => p.text);
	});
	let node = $state<HTMLElement>();

	onMount(() => {
		// With reduced motion, lines appear whole and don't rotate.
		const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
		let timer: ReturnType<typeof setTimeout>;
		let disposed = false;
		const step = () => {
			if (!line) return;
			if (typed < length) {
				typed++;
				typing = true;
				timer = setTimeout(step, 28);
			} else if (lines.length > 1) {
				typing = false;
				const next = () => {
					// Hold the line while someone is reaching for a link in it.
					if (node?.matches(':hover, :focus-within')) return void (timer = setTimeout(next, 600));
					index = (index + 1) % lines.length;
					typed = 0;
					step();
				};
				timer = setTimeout(next, 3200);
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

<p class="ticker" aria-live="off" bind:this={node}>
	{#if line}
		<span class="text">
			{#each shown as part}{#if part.href}<a href={part.href} rel="noopener">{part.text}</a>{:else}{part.text}{/if}{/each}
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
