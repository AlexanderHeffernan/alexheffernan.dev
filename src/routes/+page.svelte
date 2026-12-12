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

	let { data }: PageProps = $props();
	const { profile, projects, posts } = $derived(data);

	const theme = getTheme();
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
		if (weekday === 'Sat') return 'How much can I build by Sunday?';
		if (weekday === 'Sun') return 'Trying to ship it before Monday';
		if (hour < 12) return 'Building agents at Autohive';
		if (hour < 17) return 'Using agents to build agents';
		if (weekday === 'Fri') return 'Picking a weekend project';
		return 'Building a tool I wanted today';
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
		<h1>{profile.name.split(' ')[0]}<br />{profile.name.split(' ')[1]}<span>.</span></h1>
		<p class="lede">{profile.intro}</p>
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
		<h2>Selected projects</h2>
		<a class="all" href="/projects">All projects <Icon name="arrow" size={16} /></a>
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
					<a class="job-cover" href={job.url} rel="noopener" tabindex="-1">
						<img src={job.cover} alt={job.coverAlt ?? ''} width="1200" height="1500" loading="lazy" decoding="async" />
					</a>
				{/if}
				<div class="what">
					<div class="roles">
						{#each job.roles as role}
							<p><b>{role.title}</b><span>{span(role)}</span></p>
						{/each}
					</div>
					<h3>
						{#if job.logo}<img class="logo" src={job.logo} alt="" width="36" height="36" loading="lazy" />{/if}
						{#if job.url}<a href={job.url} rel="noopener">{job.company}</a>{:else}{job.company}{/if}
					</h3>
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
			<article class="school card" class:has-photo={ed.photo} data-reveal style="--delay: {i * 80}ms; --tone: {ed.accent ?? 'var(--accent)'}">
				{#if ed.photo}
					<svelte:element this={ed.photoLink ? 'a' : 'div'} class="photo" href={ed.photoLink} title={ed.photoLink ? 'Open full size' : undefined}>
						<img src={ed.photo} alt={ed.photoAlt ?? ''} width="720" height="960" loading="lazy" decoding="async" />
					</svelte:element>
				{/if}
				<div>
				<span class="years">{ed.start} – {ed.end}</span>
				{#if ed.honours}<p class="honours">{ed.honours}</p>{/if}
				<h3>{ed.degree}</h3>
				<p class="where">{#if ed.logo}<img class="logo small" src={ed.logo} alt="" width="26" height="26" loading="lazy" />{/if}{ed.school}</p>
				<p class="detail">{ed.detail}</p>
				</div>
			</article>
		{/each}
	</div>
</section>

{#if posts.length}
	<section id="writing" class="section wrap">
		<div class="section-head" data-reveal>
			<h2>Writing</h2>
			<a class="all" href="/writing">All writing <Icon name="arrow" size={16} /></a>
		</div>
		<ul class="posts">
			{#each posts as post, i}
				<li data-reveal style="--delay: {i * 80}ms"><PostCard {post} /></li>
			{/each}
		</ul>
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
	h1 span { color: var(--accent); }
	h1 { font: 750 clamp(70px, min(8vw, 15vh), 122px)/.92 var(--display); letter-spacing: -.052em; margin: 26px 0 28px -.045em; }
	.meta { position: absolute; bottom: 30px; left: 0; display: flex; align-items: center; gap: 10px; color: #b7b7c9; max-width: 65%; pointer-events: auto; }
	.lede { max-width: 25em; margin: 0 0 28px; font-size: clamp(17px, 1.32vw, 20px); color: #d0cfdc; line-height: 1.55; text-wrap: pretty; }
	.hero .primary :global(svg) { transform: rotate(90deg); }
	#projects { margin-top: 54px; }
	.section-head { margin-bottom: 26px; display: flex; align-items: center; justify-content: space-between; }
	.posts { list-style: none; margin: 0; padding: 0; border-bottom: 1px solid var(--line-strong); }
	.cta { display: flex; flex-wrap: wrap; gap: 10px; }

	.section-head h2 { display: flex; gap: .4em; align-items: center; font: 700 clamp(1.55rem, 3vw, 2.65rem)/1.15 var(--display); letter-spacing: -.045em; }
	.grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
	.all { display: inline-flex; align-items: center; gap: 8px; font-size: .92rem; color: var(--accent); font-weight: 500; text-decoration: none; white-space: nowrap; }
	.all:hover { color: var(--text); }

	.jobs { list-style: none; padding: 0; margin: 0; display: grid; gap: 18px; }
	.job {
		display: grid; grid-template-columns: minmax(0, 0.62fr) minmax(0, 1.38fr); overflow: hidden;
		background: radial-gradient(ellipse at 100% 0%, color-mix(in srgb, var(--tone) 20%, transparent), transparent 60%), var(--raised);
		transition: border-color 300ms;
	}
	.job:hover { border-color: color-mix(in srgb, var(--tone) 40%, var(--line)); }
	.job-cover { position: relative; display: block; min-height: 240px; overflow: hidden; border-right: 1px solid var(--line); background: var(--raised-2); }
	.job-cover img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: cover; object-position: center 55%; transition: transform 600ms cubic-bezier(.2,.7,.2,1); }
	.job:hover .job-cover img { transform: scale(1.03); }
	.what { padding: clamp(22px, 3vw, 34px); }
	.roles { display: flex; flex-wrap: wrap; gap: 4px 22px; margin-bottom: 14px; }
	.roles p { margin: 0; display: grid; }
	.roles b { font-weight: 600; font-size: 0.92rem; }
	.roles span { font: 0.78rem var(--mono); color: var(--faint); }
	.what h3 { display: flex; align-items: center; gap: 12px; font-size: 1.7rem; margin-bottom: 10px; }
	.logo { flex: none; width: 40px; height: 40px; object-fit: contain; }
	.logo[src$='autohive.png'] { border-radius: 9px; }
	.logo[src$='xrb.webp'] { width: 68px; object-fit: cover; border-radius: 6px; }
	.logo.small { width: 28px; height: 28px; }
	.what h3 a { text-decoration: none; }
	.what h3 a:hover { color: var(--tone); }
	.summary { margin: 0 0 14px; color: var(--muted); }
	.what ul:not(.chips) { margin: 0 0 18px; padding-left: 1.2em; color: #dcdfe6; }
	.what ul:not(.chips) li + li { margin-top: 8px; }
	.what li::marker { color: var(--tone); }

	.schools { display: grid; grid-template-columns: 1fr 1.15fr; gap: 18px; }
	.school {
		padding: clamp(24px, 3vw, 36px); overflow: hidden;
		background: radial-gradient(ellipse at 100% 0%, color-mix(in srgb, var(--tone) 30%, transparent), transparent 60%), var(--raised);
		border-color: color-mix(in srgb, var(--tone) 40%, var(--line));
	}
	.has-photo { display: grid; grid-template-columns: minmax(150px, 0.75fr) 1fr; gap: 26px; align-items: center; }
	.photo { display: block; transition: transform 300ms cubic-bezier(.2,.7,.2,1); }
	a.photo:hover { transform: rotate(-1.5deg) scale(1.02); }
	.photo img { display: block; width: 100%; aspect-ratio: 3 / 4; object-fit: cover; object-position: center 40%; border-radius: 16px; border: 1px solid var(--line-strong); box-shadow: 0 18px 40px -18px rgb(0 0 0 / 0.7); }
	a.photo img { object-position: top; }
	.years { font: 0.8rem var(--mono); color: var(--faint); }
	.honours { color: color-mix(in oklab, var(--tone) 55%, white); margin: 18px 0 10px; font: 800 clamp(1.7rem, 3vw, 2.4rem)/1 var(--display); letter-spacing: -0.04em; }
	.school h3 { font-size: 1.15rem; font-family: var(--body); font-weight: 600; letter-spacing: -0.01em; }
	.where { display: flex; align-items: center; gap: 9px; margin: 6px 0 14px; color: var(--muted); }
	.detail { margin: 0; color: var(--faint); font-size: 0.94rem; }


	@media (max-width: 980px) {
		.hero-copy { width: 49%; }
		h1 { font-size: 8.7vw; }
		.grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
		.schools, .job { grid-template-columns: minmax(0, 1fr); }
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
		.has-photo { grid-template-columns: 1fr; gap: 20px; }
		.photo img { aspect-ratio: 4 / 3; object-position: center 18%; }
	}
</style>
