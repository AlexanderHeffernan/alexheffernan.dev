---
title: LastPeek
tagline: Get feedback on X and LinkedIn drafts with one link.
description: >-
  Write a post for X or LinkedIn, send friends one link, and get their feedback before it goes out. They don't need an account.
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
    alt: The same post as it'll look on LinkedIn
  - src: /projects/lastpeek/friend-review-agent.webp
    alt: Reviewing a friend's draft, with feedback left through Claude
  - src: /projects/lastpeek/drafts-queue.webp
    alt: Drafts waiting for review, and recent feedback
  - src: /projects/lastpeek/agents-mcp.webp
    alt: Choosing which agents can connect over MCP
---

I often send friends a post for a second opinion before it goes out. Usually that meant copying the text or taking screenshots, which got messy once photos were involved. They couldn't see how it would really look, and their replies got buried in the chat.

So I built LastPeek. You write your post and see it the way it'll look on X or LinkedIn, then send friends one link. They highlight the bit they mean and leave a comment, with just a name and no account. Fix what they catch, then post it.

It's live now, invite-only with a waitlist.

## How feedback works

A draft looks the way it will once it's posted, with its photos, videos and any posts that follow on from it. Friends open the link, read it like a normal post and click the part they want to talk about. They only need to give a name when they send their comment.

When I change the draft, the same link shows the new version, so I never have to send it twice. Once I'm happy with it, I can post to X straight from LastPeek.

## Agents can help too

A lot of what I post about, I've just built with an AI agent. It already knows what we made, so starting again in a blank text box felt silly.

LastPeek has an MCP server, so agents like Claude, ChatGPT and Amp can draft a post and read the feedback that comes back. I choose what each one is allowed to do, and none of them can post for me.

## What was hard

People comment on a post while I'm still changing it. If a friend points out a typo I've already fixed, their comment stops making sense. So LastPeek remembers the version each person was looking at, and you can compare it with the latest one.

Drafts also need to stay private, including the photos and videos in them. LastPeek checks you're allowed in every time you open a file, so turning off a link cuts off everything behind it straight away.

## How it runs

The whole thing runs on my Raspberry Pi. Every change is tested in real browsers first, and the Pi only switches over once the new version is up and healthy. The code is open source, so you can run your own.
