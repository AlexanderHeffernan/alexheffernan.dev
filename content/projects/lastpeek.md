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
links:
  site: https://lastpeek.alexheffernan.dev
  repo: https://github.com/AlexanderHeffernan/LastPeek
stack: [SvelteKit, TypeScript, PostgreSQL, MCP, X API, LinkedIn API]
---

I often sent friends a post for a second opinion before posting it. Usually that meant copying text or taking screenshots, which got messy as soon as media was involved.

LastPeek makes that one link. You draft a post exactly as it'll look on X or LinkedIn, share it, and friends leave comments on the exact words without making an account. Fix what they catch, then post straight from LastPeek.

## Built for agents too

I often finish building something in Amp and want to share it. That thread already has the context, the screenshots and a pretty good idea of what went wrong along the way. Why start again in a blank text box?

I built an MCP server so I can ask the agent in that same thread to draft a post, check it against the platform limits and send me a link to review it. I can give an agent permission to draft without giving it permission to publish.

## Details I cared about

- Linked X and LinkedIn versions of the same idea, because a good LinkedIn post is rarely just a longer tweet.
- Guest reviewers with no sign-up, and live presence so you can see who's reading.
- Self-hostable with Docker, and it runs on my Raspberry Pi.
