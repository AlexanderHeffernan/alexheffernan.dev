---
title: LastPeek
tagline: Get feedback on X and LinkedIn drafts with one link.
description: >-
  An open-source place to draft X and LinkedIn posts exactly as they'll look,
  send friends one link for feedback, and post when it's right. It has an MCP
  server, so agents can draft and share posts too.
date: 2026-10
status: live
kind: Web app · Open source
featured: 1
accent: '#e8553f'
cover: /projects/lastpeek.webp
icon: /logos/lastpeek.svg
github: AlexanderHeffernan/LastPeek
motion: /projects/motion/lastpeek.mp4
links:
  site: https://lastpeek.alexheffernan.dev
  repo: https://github.com/AlexanderHeffernan/LastPeek
stack: [SvelteKit, Svelte 5, TypeScript, PostgreSQL, MCP, X API, Docker, Raspberry Pi]
media:
  - src: /projects/lastpeek/film.mp4
    poster: /projects/lastpeek/film.webp
    audio: true
    alt: The LastPeek launch film
  - src: /projects/lastpeek/landing-hero.webp
    alt: The LastPeek landing page
  - src: /projects/lastpeek/x-draft-feedback.webp
    alt: An X post with a photo, and friends' feedback pinned to the words they're about
  - src: /projects/lastpeek/linkedin-version.webp
    alt: The LinkedIn version of the same post, with its own comments
  - src: /projects/lastpeek/friend-review-agent.webp
    alt: Reviewing a friend's draft, with feedback left through Claude
  - src: /projects/lastpeek/drafts-queue.webp
    alt: Drafts waiting for review, and recent feedback
  - src: /projects/lastpeek/agents-mcp.webp
    alt: Connecting agents over MCP in settings
---

I often send friends a post for a second opinion before it goes out. Usually that meant copying text or taking screenshots, which got messy once photos were involved. Their replies got buried in the group chat too.

Built LastPeek to make that easier. Draft a post or thread exactly as it'll look on X, then send friends one link. They highlight words and leave notes with just a name, no account needed. Fix what they catch, then post. It's live now, invite-only with a waitlist.

## What it does

- X posts and threads with photos and video, using X's own character counting
- A LinkedIn version of the same post, with its own text and comments
- One review link that always shows the latest version, or private reviews for chosen friends
- Feedback pinned to the exact words, image or video moment it's about
- Pro adds posting straight to X, replies, quotes and a private AI review
- An MCP server, so agents like Claude or Amp can draft posts and read feedback

## The hard bits

Feedback has to stay attached to what the reviewer actually saw. Every save on a shared draft makes a snapshot that never changes, so older comments still point at the old wording. Autosave checks the edit version too, so two tabs can't quietly overwrite each other.

Anyone with a review link can read the draft, so photos and videos live outside the public folder and every request rechecks access. Revoking a link or removing a friend cuts off the post and its media straight away.

X API calls cost money. Lookups reserve their cost before they run and count against each account's monthly allowance, with a global cap on top.

Agents connect over OAuth and only get the permissions I tick. Feedback they leave shows up as me, labelled "via Claude" or whichever agent sent it. A connection never gains new access without me approving it.

## How it's built

SvelteKit and TypeScript on one Node server, with PostgreSQL and private files on disk. No third-party service is needed to run it. It's open source and runs on a Raspberry Pi 5 behind a Cloudflare Tunnel. Every push to main runs checks and browser tests in Chromium and WebKit, builds ARM64 and AMD64 images, then the Pi swaps over once the new one passes its health check.

Started it on 30 October. Most of its 131 commits came out of Amp threads.
