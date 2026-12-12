<script lang="ts">
	import Icon from '#lib/Icon.svelte';
	import { formatDate } from '#lib/reveal.ts';
	import type { Post } from '#lib/server/content.ts';
	let { post }: { post: Omit<Post, 'html'> } = $props();
</script>

<a href="/writing/{post.slug}">
	<img src={post.cover ?? '/images/desk.webp'} alt="" width="104" height="62" loading="lazy" />
	<strong>{post.title}</strong>
	<time datetime={post.date}>{formatDate(post.date)} · {post.readingMinutes} min read</time>
	<Icon name="arrow" size={18} />
</a>

<style>
	a { display: grid; grid-template-columns: auto 1fr auto auto; gap: 22px; align-items: center; padding: 16px 0; text-decoration: none; border-top: 1px solid var(--line-strong); }
	img { object-fit: cover; border-radius: 8px; transition: transform .25s; }
	strong { font: 650 1.25rem/1.2 var(--display); letter-spacing: -.02em; }
	time { font: .78rem var(--mono); color: var(--faint); }
	a:is(:hover,:focus-visible) { color: var(--accent); }
	a:is(:hover,:focus-visible) img { transform: rotate(-4deg) scale(1.06); }
	@media (max-width: 760px) {
		a { grid-template-columns: auto 1fr; gap: 6px 14px; }
		img { grid-row: span 2; width: 74px; height: 54px; }
		strong { font-size: 1.05rem; }
		time { font-size: .7rem; }
		a :global(svg) { display: none; }
	}
</style>
