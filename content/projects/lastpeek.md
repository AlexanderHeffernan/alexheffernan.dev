---
title: LastPeek
tagline: Get feedback on X and LinkedIn drafts with one link.
description: >-
  An open-source place to draft X and LinkedIn posts exactly as they'll look,
  send friends one link for feedback, and post when it's right. It has an MCP
  server, so agents can draft and share posts too.
date: 2026-10
status: beta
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
stack: [SvelteKit, TypeScript, PostgreSQL, MCP, X API, LinkedIn API]
media:
  - src: /projects/lastpeek/film.mp4
    poster: /projects/lastpeek/film.webp
    audio: true
    alt: The LastPeek launch film
  - src: /projects/lastpeek.webp
    alt: The LastPeek landing page
---

I often send friends a post for a second opinion before posting it. Usually that meant copying text or taking screenshots, which got messy as soon as an image or video was involved.

LastPeek makes that one link. Draft a post exactly as it'll look on X or LinkedIn, send the link, and friends can comment on the exact words without making an account. Fix what they catch, then post straight from LastPeek.

## Agents can use it too

A lot of what I post about, I've just built with an agent in Amp. That thread already has the context and the screenshots, so starting again in a blank text box felt silly.

LastPeek has an MCP server, so I can ask the agent in that same thread to draft a post, check it against the platform limits and send me a link to review. It can draft without being able to publish.

## Details I cared about

- X and LinkedIn versions of the same idea stay linked, because a good LinkedIn post is rarely just a longer tweet.
- Reviewers don't need to sign up, and you can see who's reading live.
- It's open source, runs in Docker and lives on my Raspberry Pi.

It's in beta and invite-only for now, with a waitlist on the site.
