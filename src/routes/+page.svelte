<script lang="ts">
	import Seo from '#lib/Seo.svelte';
	import Icon from '#lib/Icon.svelte';
	import Harbour from '#lib/Harbour.svelte';
	import Desk from '#lib/Desk.svelte';
	import ActivityTicker from '#lib/ActivityTicker.svelte';
	import ProjectCard from '#lib/ProjectCard.svelte';
	import PostCard from '#lib/PostCard.svelte';
	import { formatDate } from '#lib/reveal.ts';
	import { getTheme } from '#lib/theme.ts';
	import type { PageProps } from './$types';
	import { flip } from 'svelte/animate';
	import { fade, slide } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';

	let { data }: PageProps = $props();
	const { profile, projects, posts } = $derived(data);

	const theme = getTheme();
	let allPosts = $state(false);
	let query = $state('');
	let tag = $state('');
	// Most-used tags first.
	const tags = $derived.by(() => {
		const count = new Map<string, number>();
		for (const t of posts.flatMap((p) => p.tags)) count.set(t, (count.get(t) ?? 0) + 1);
		return [...count].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0])).map(([t]) => t);
	});
	const shownPosts = $derived.by(() => {
		if (!allPosts) return posts.slice(0, 3);
		const q = query.trim().toLowerCase();
		return posts.filter((p) => (!tag || p.tags.includes(tag)) && (!q || `${p.title} ${p.description} ${p.tags.join(' ')}`.toLowerCase().includes(q)));
	});
	const motion = { duration: 420, easing: cubicOut };
	const { hour, minute, weekday } = $derived(theme);
	const time = $derived(minute ? `${hour % 12 || 12}:${minute} ${hour < 12 ? 'AM' : 'PM'}` : '');
	const dark = $derived(hour < 6 || hour >= 20);
	const hint = $derived.by(() => {
		if (!minute) return '';
		if (hour < 1) return 'So much for an early night';
		if (hour < 6) return 'Asleep. My agents might not be.';
		if (hour < 9) return 'One quick fix before breakfast';
		if (hour >= 23) return 'Still on that “one last change”';
		if (hour >= 21) return 'Right, one last change…';
		// Most of the day the line is just true; the jokes are for the odd hours.
		if (weekday === 'Sat' || weekday === 'Sun') return 'Working on side projects';
		if (hour < 17) return 'Working at Autohive';
		return 'Working on side projects';
	});

	const span = (r: { start: string; end?: string }) => `${formatDate(r.start)} – ${r.end ? formatDate(r.end) : 'Now'}`;
</script>

<Seo
	title="Alex Heffernan · AI software engineer in Wellington, NZ"
	description={profile.description}
	type="profile"
	jsonld={[
		{
			'@type': 'ProfilePage',
			mainEntity: {
				'@type': 'Person',
				'@id': 'https://alexheffernan.dev/#alex',
				name: profile.name,
				alternateName: profile.shortName,
				url: profile.url,
				image: 'https://alexheffernan.dev/images/headshot.webp',
				jobTitle: 'AI Software Engineer',
				worksFor: { '@type': 'Organization', name: 'Autohive', url: 'https://autohive.com' },
				alumniOf: [
					{ '@type': 'CollegeOrUniversity', name: 'Victoria University of Wellington' },
					{ '@type': 'HighSchool', name: "St Patrick's College Silverstream" }
				],
				hasCredential: {
					'@type': 'EducationalOccupationalCredential',
					credentialCategory: 'degree',
					name: 'Bachelor of Engineering with Honours (First Class) in Software Engineering'
				},
				address: { '@type': 'PostalAddress', addressLocality: 'Wellington', addressCountry: 'NZ' },
				knowsAbout: ['AI agents', 'LLMs', 'Software engineering', 'C#', '.NET', 'TypeScript', 'Svelte', 'Rust', 'Swift'],
				sameAs: [profile.links.github, profile.links.x, profile.links.linkedin]
			}
		},
		{ '@type': 'WebSite', name: 'Alex Heffernan', url: profile.url }
	]}
/>

<section class="hero-band">
	<Harbour />
<div class="hero wrap">
	<div class="hero-copy">
		<div class="location" class:dark>
			<img data-opening fetchpriority="high" src="/images/avatar.webp" width="64" height="64" alt={profile.name} />
			<div>
				<div class="clock">Wellington, NZ
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
						{#if dark}<path d="M10 2A10 10 0 1 0 22 14 9 9 0 0 1 10 2" />
						{:else}<circle cx="12" cy="12" r="5"/><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>{/if}
					</svg>
					{time}
				</div>
				{#key hint}<small>{hint}</small>{/key}
			</div>
		</div>
		<h1 aria-label={profile.name}><span aria-hidden="true">{profile.name.split(' ')[0]}</span><br /><span aria-hidden="true">{profile.name.split(' ')[1]}<i class="dot"></i></span></h1>
		<p class="lede">{#each profile.intro.split('Autohive') as part, i}{#if i}<a href="https://autohive.com">Autohive</a>{/if}{part}{/each}</p>
		<div class="cta">
			<a class="button primary" href="#projects">View projects <Icon name="arrow" /></a>
			<a class="button ghost" href={profile.links.resume}>Résumé <Icon name="external" /></a>
		</div>
	</div>
	<div class="meta"><Icon name="github" size={16}/><ActivityTicker /></div>
</div>
</section>

<section id="projects" class="section wrap">
	<div class="section-head" data-reveal>
		<h2>Things I’ve built</h2>
		<a class="all" href={profile.links.github} rel="noopener">More on GitHub <Icon name="external" size={16} /></a>
	</div>
	<ul class="grid">
		{#each projects as p, i}
			<li data-reveal style="--delay: {i % 3 * 65}ms"><ProjectCard {p} /></li>
		{/each}
	</ul>
</section>

<section id="experience" class="section wrap">
	<div class="section-head" data-reveal>
		<h2>Experience</h2>
	</div>
	<ol class="jobs">
		{#each profile.experience as job}
			<li class="job card" data-reveal style="--tone: {job.accent ?? 'var(--accent)'}">
				{#if job.cover}
					<a class="job-cover" href={job.url} rel="noopener" tabindex="-1" aria-label={job.company}>
						<img src={job.cover} alt={job.coverAlt ?? ''} width="1200" height="1500" loading="lazy" decoding="async" />
					</a>
				{/if}
				<div class="what">
					<div class="top">
						<h3>
							{#if job.logo}<img class="logo" src={job.logo} alt="" width="36" height="36" loading="lazy" />{/if}
							{#if job.url}<a href={job.url} rel="noopener">{job.company}</a>{:else}{job.company}{/if}
						</h3>
						<div class="roles">
							{#each job.roles as role}
								<p><b>{role.title}</b><span>{span(role)}</span></p>
							{/each}
						</div>
					</div>
					<p class="summary">{job.summary}</p>
					{#if job.highlights.length}
						<ul>{#each job.highlights as h}<li>{h}</li>{/each}</ul>
					{/if}
					<ul class="chips">{#each job.stack as s}<li class="chip">{s}</li>{/each}</ul>
				</div>
			</li>
		{/each}
	</ol>
</section>

<section id="education" class="section wrap">
	<div class="section-head" data-reveal>
		<h2>Education</h2>
	</div>
	<div class="schools">
		{#each profile.education as ed, i}
			<article class="school card" data-reveal style="--delay: {i * 80}ms; --tone: {ed.accent ?? 'var(--accent)'}">
				{#if ed.photo}
					<div class="photo" class:poster={ed.photoLink}>
						<img src={ed.photo} alt={ed.photoAlt ?? ''} width="720" height="960" loading="lazy" decoding="async" />
					</div>
				{/if}
				<div class="school-body">
					<p class="where">{#if ed.logo}<img class="logo small" src={ed.logo} alt="" width="26" height="26" loading="lazy" />{/if}<span>{ed.school}</span><span class="years">{ed.start} – {ed.end}</span></p>
					{#if ed.honours}<p class="honours">{ed.honours}</p>{/if}
					<h3>{ed.degree}</h3>
					<p class="detail">{ed.detail}</p>
					{#if ed.photoLink}
						<a class="poster-link" href={ed.photoLink} target="_blank" rel="noopener">See the full poster <Icon name="external" size={15} /></a>
					{/if}
				</div>
			</article>
		{/each}
	</div>
</section>

{#if posts.length}
	<section id="writing" class="section wrap">
		<div class="section-head" data-reveal>
			<h2>Writing</h2>
		</div>
		{#if allPosts}
			<div class="filters" transition:slide={motion}>
				<label class="search">
					<Icon name="search" size={16} />
					<input type="search" placeholder="Search posts" bind:value={query} aria-label="Search posts" />
				</label>
				<div class="tags" role="group" aria-label="Filter by tag">
					<button class:on={!tag} aria-pressed={!tag} onclick={() => tag = ''}>All</button>
					{#each tags as t}<button class:on={tag === t} aria-pressed={tag === t} onclick={() => tag = tag === t ? '' : t}>{t}</button>{/each}
				</div>
			</div>
		{/if}
		<ul class="posts" id="post-list" data-reveal>
			{#each shownPosts as post, i (post.slug)}
				<li animate:flip={motion} in:slide={{ ...motion, delay: allPosts ? 60 + i * 40 : 0 }} out:slide={{ duration: 260, easing: cubicOut }}>
					<div in:fade={{ duration: 360, delay: allPosts ? 120 + i * 40 : 0 }}><PostCard {post} /></div>
				</li>
			{:else}
				<li class="empty" in:fade={{ duration: 200 }}>No posts match that yet.</li>
			{/each}
		</ul>
		{#if posts.length > 3}
			<button class="all expand" aria-expanded={allPosts} aria-controls="post-list" onclick={() => { allPosts = !allPosts; query = ''; tag = ''; }}>
				{allPosts ? 'Show fewer' : `Show all ${posts.length} posts`} <Icon name="arrow" size={16} />
			</button>
		{/if}
	</section>
{/if}

<Desk {profile} />

<style>
	.hero-band { position: relative; isolation: isolate; margin-top: -80px; background: #07091a; }
	.hero { position: relative; pointer-events: none; min-height: 100dvh; padding: 88px 0; display: flex; align-items: center; }
	.hero-copy { width: min(42vw, 560px); pointer-events: auto; }
	.location { display: flex; align-items: center; gap: 16px; color: var(--text); --light: var(--accent-2); }
	.location img { width: 64px; height: 64px; border-radius: 50%; object-fit: cover; }
	.clock { display: flex; align-items: center; gap: 8px; font: 500 13px/18px var(--mono); }
	.clock svg { color: var(--light); filter: drop-shadow(0 0 5px currentColor); }
	.location:not(.dark) svg { animation: turn 24s linear infinite; }
	.location small { display: flex; align-items: center; gap: 9px; font: 500 15px/20px var(--body); min-height: 20px; margin-top: 5px; color: var(--light); }
	.location small::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: currentColor; animation: beacon 2.6s ease-out infinite; }
	@keyframes beacon { from { box-shadow: 0 0 0 0 currentColor; } 70%, to { box-shadow: 0 0 0 7px transparent; } }
	@keyframes turn { to { rotate: 360deg; } }
	.dot { display: inline-block; width: .17em; height: .17em; margin-left: .05em; border-radius: 50%; background: var(--accent); transition: background-color .8s; }
	h1 { font: 750 clamp(70px, min(8vw, 15vh), 122px)/.92 var(--display); letter-spacing: -.052em; margin: 26px 0 28px -.045em; }
	.meta { position: absolute; bottom: 30px; left: 0; display: flex; align-items: center; gap: 10px; color: #b7b7c9; max-width: 65%; pointer-events: auto; }
	.meta > :global(svg) { flex: none; }
	.lede a { color: var(--text); text-decoration: underline; text-decoration-color: rgb(var(--accent-rgb) / .55); text-decoration-thickness: 1.5px; text-underline-offset: .22em; }
	.lede a:hover { color: var(--accent); text-decoration-color: var(--accent); }
	.lede { max-width: 25em; margin: 0 0 28px; font-size: clamp(17px, 1.32vw, 20px); color: #d0cfdc; line-height: 1.55; text-wrap: pretty; }
	.hero .primary :global(svg) { transform: rotate(90deg); }
	#projects { margin-top: 54px; }
	.section-head { margin-bottom: 26px; display: flex; align-items: center; justify-content: space-between; }
	.posts { list-style: none; margin: 0; padding: 0; border-bottom: 1px solid var(--line-strong); }
	.cta { display: flex; flex-wrap: wrap; gap: 10px; }

	.section-head h2 { display: flex; gap: .4em; align-items: center; font: 700 clamp(1.55rem, 3vw, 2.65rem)/1.15 var(--display); letter-spacing: -.045em; }
	/* Six tracks so a lone last card can sit centred instead of leaving a hole. */
	.grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 18px; }
	.grid > li { grid-column: span 2; }
	.grid > li:last-child:nth-child(3n + 1) { grid-column: 3 / span 2; }
	.all { display: inline-flex; align-items: center; gap: 8px; font-size: .92rem; color: var(--accent); font-weight: 500; text-decoration: none; white-space: nowrap; }
	.all:hover { color: var(--text); }

	.jobs { list-style: none; padding: 0; margin: 0; display: grid; gap: 16px; }
	.job {
		display: grid; grid-template-columns: minmax(200px, 0.42fr) minmax(0, 1.58fr); overflow: hidden;
		background: radial-gradient(ellipse at 100% 0%, color-mix(in srgb, var(--tone) 16%, transparent), transparent 60%), var(--raised);
		transition: border-color 300ms;
	}
	.job:hover { border-color: color-mix(in srgb, var(--tone) 40%, var(--line)); }
	.job-cover { position: relative; display: block; min-height: 200px; overflow: hidden; border-right: 1px solid var(--line); background: var(--raised-2); }
	.job-cover img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: cover; object-position: center 45%; transition: transform 600ms cubic-bezier(.2,.7,.2,1); }
	.job:hover .job-cover img { transform: scale(1.04); }
	.what { padding: clamp(20px, 2.4vw, 28px) clamp(20px, 2.8vw, 32px); }
	.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 20px; margin-bottom: 8px; }
	.roles { display: flex; flex-wrap: wrap; gap: 2px 18px; }
	.roles p { margin: 0; font-size: .86rem; color: var(--muted); }
	.roles b { font-weight: 600; color: var(--text); }
	.roles span { margin-left: 8px; font: 0.76rem var(--mono); color: var(--faint); }
	.what h3 { display: flex; align-items: center; gap: 12px; font-size: 1.5rem; margin: 0; }
	.logo { flex: none; width: 36px; height: 36px; object-fit: contain; border-radius: 9px; }
	.logo.small { width: 26px; height: 26px; border-radius: 7px; }
	.what h3 a { text-decoration: none; }
	.what h3 a:hover { color: var(--tone); }
	.summary { margin: 0 0 12px; color: var(--muted); }
	.what ul:not(.chips) { margin: 0 0 16px; padding-left: 1.1em; color: #dcdfe6; font-size: .96rem; }
	.what ul:not(.chips) li + li { margin-top: 6px; }
	.what li::marker { color: var(--tone); }

	.schools { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
	.school {
		display: flex; flex-direction: column; overflow: hidden;
		background: radial-gradient(ellipse at 100% 100%, color-mix(in srgb, var(--tone) 22%, transparent), transparent 62%), var(--raised);
		transition: border-color 300ms;
	}
	.school:hover { border-color: color-mix(in srgb, var(--tone) 45%, var(--line)); }
	.photo { position: relative; display: block; aspect-ratio: 16 / 9; overflow: hidden; border-bottom: 1px solid var(--line); }
	.photo::after { content: ''; position: absolute; inset: 0; background: linear-gradient(transparent 55%, color-mix(in srgb, var(--raised) 70%, transparent)); }
	.photo img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center 22%; transition: transform 600ms cubic-bezier(.2,.7,.2,1); }
	.poster img { object-position: center 8%; }
	.school:hover .photo img { transform: scale(1.04); }
	.school-body { padding: clamp(20px, 2.6vw, 30px); }
	.where { display: flex; align-items: center; gap: 10px; margin: 0; color: var(--muted); font-size: .92rem; }
	.years { margin-left: auto; font: 0.78rem var(--mono); color: var(--faint); white-space: nowrap; }
	.honours { color: color-mix(in oklab, var(--tone) 55%, white); margin: 18px 0 8px; font: 750 clamp(1.6rem, 2.5vw, 2.15rem)/1.05 var(--display); letter-spacing: -0.04em; }
	.school h3 { font-size: 1.05rem; font-family: var(--body); font-weight: 600; letter-spacing: -0.01em; margin: 0 0 10px; }
	.detail { margin: 0; color: var(--faint); font-size: 0.94rem; }
	.poster-link { display: inline-flex; align-items: center; gap: 8px; margin-top: 18px; padding: 9px 15px; border: 1px solid color-mix(in srgb, var(--tone) 45%, var(--line-strong)); border-radius: 999px; color: var(--text); font-size: .88rem; font-weight: 550; text-decoration: none; transition: background 200ms, border-color 200ms; }
	.poster-link:hover { background: color-mix(in srgb, var(--tone) 16%, transparent); border-color: var(--tone); }

	.posts + .expand { margin-top: 18px; }
	.expand :global(svg) { rotate: 90deg; transition: rotate 300ms; }
	.expand[aria-expanded='true'] :global(svg) { rotate: -90deg; }
	.filters { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 18px; padding-bottom: 20px; }
	.search { display: flex; align-items: center; gap: 10px; flex: 0 1 300px; height: 42px; padding: 0 14px; border: 1px solid var(--line-strong); border-radius: 12px; background: var(--raised); color: var(--faint); transition: border-color 200ms, box-shadow 200ms; }
	.search:focus-within { border-color: color-mix(in srgb, var(--accent) 60%, var(--line)); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 14%, transparent); }
	.search input { flex: 1; min-width: 0; border: 0; outline: 0; background: none; color: var(--text); font: inherit; font-size: .94rem; }
	.search input::-webkit-search-cancel-button { filter: invert(.6); }
	.tags { display: flex; gap: 6px; flex: 1 1 320px; min-width: 0; overflow-x: auto; scrollbar-width: none; margin-left: -16px; padding: 2px 24px 2px 16px; mask: linear-gradient(90deg, transparent, #000 16px, #000 calc(100% - 48px), transparent); }
	.tags::-webkit-scrollbar { display: none; }
	.tags button { flex: none; }
	.tags button { height: 32px; padding: 0 13px; border: 1px solid var(--line-strong); border-radius: 999px; color: var(--muted); font: 0.78rem var(--mono); transition: color 200ms, background 200ms, border-color 200ms; }
	.tags button:hover { color: var(--text); border-color: var(--faint); }
	.tags button.on { color: #1a0a04; background: var(--accent); border-color: var(--accent); }
	.empty { padding: 26px 0; border-top: 1px solid var(--line-strong); color: var(--faint); }

	@media (max-width: 980px) {
		.hero-copy { width: 49%; }
		h1 { font-size: 8.7vw; }
		.grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
		.grid > li:last-child:nth-child(3n + 1) { grid-column: span 2; }
		.grid > li:last-child:nth-child(odd) { grid-column: 2 / span 2; }
		.schools, .job { grid-template-columns: minmax(0, 1fr); }
		.top { flex-direction: column; align-items: flex-start; }
		.what h3 { font-size: clamp(1.35rem, 5vw, 1.7rem); overflow-wrap: anywhere; }
		.job-cover { border-right: 0; border-bottom: 1px solid var(--line); aspect-ratio: 1200 / 630; }
		.job-cover { min-height: 0; }
	}
	@media (max-width: 760px), (max-aspect-ratio: 1/1) {
		.hero-band { --scene-height: clamp(56vw, 100dvh - 476px, min(94vw, 50dvh)); }
		.hero { padding: 86px 0 var(--scene-height); }
		.hero-copy { width: 100%; }
		h1 { font-size: min(17vw, 88px); margin-block: 20px; }
		.lede { font-size: 16px; margin-bottom: 20px; }
		.meta { max-width: calc(100% - 94px); bottom: 20px; }
		#projects { margin-top: 32px; }
		.section-head { gap: 8px; margin-bottom: 18px; }
		.all { font-size: .82rem; gap: 4px; }
		.location img { width: 52px; height: 52px; }
		.location small { font-size: clamp(12px, 3.7vw, 15px); }
		.clock { font-size: 12px; gap: 6px; }
		.hero .button { padding-inline: 15px; font-size: 14px; min-height: 44px; }
	}
	@media (max-width: 760px) and (max-height: 740px) {
		.hero-band { --scene-height: clamp(max(210px, 60vw), 100dvh - 432px, 80vw); }
		.hero { padding-top: 76px; }
		h1 { font-size: min(16vw, 62px); margin-block: 14px; }
		.lede { line-height: 1.45; margin-bottom: 16px; }
	}
	@media (max-width: 640px) {
		.grid { grid-template-columns: minmax(0, 1fr); }
		.grid > li, .grid > li:last-child:nth-child(odd) { grid-column: auto; }
	}
</style>
