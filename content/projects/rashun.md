---
title: Rashun
tagline: Know your AI limits before you hit them.
description: >-
  AI coding tools cut you off when you hit your limit. Rashun shows how much you have left on each one from your Mac's menu bar, and warns you before you run out.
date: 2026-02
status: live
kind: macOS app + CLI · Open source
featured: 2
accent: '#8b7bff'
cover: /projects/rashun.webp
icon: /logos/rashun.webp
github: AlexanderHeffernan/Rashun
motion: /projects/motion/rashun.mp4
links:
  site: https://rashun.alexheffernan.dev
  repo: https://github.com/AlexanderHeffernan/Rashun
  writing: /writing/taking-rashun-cross-platform
stack: [Swift, SwiftUI, AppKit, CLI, GitHub Actions]
media:
  - src: /projects/rashun/film.mp4
    poster: /projects/rashun/film.webp
    audio: true
    alt: A short film of Rashun catching an Amp limit before it hits
  - src: /projects/rashun/menu-bar.webp
    alt: The menu bar dropdown with Amp, Codex and Copilot quotas
  - src: /projects/rashun/usage-history.webp
    alt: The usage history window with forecasts
  - src: /projects/rashun/cli.webp
    alt: The rashun CLI showing usage for every source
  - src: /projects/rashun/preferences.webp
    alt: Preferences, with sources and notification rules
---

## The problem

AI coding tools only give you so much use before they cut you off, and then you wait for it to reset. If you use more than one, each has its own limit and its own reset, and it's hard to know where you stand.

I ran into this in early 2026. I'd spent the summer of 2025 as an intern at Autohive, where I work now, and had all the AI I could use. Going back to uni, I wanted to keep building that way, but as a student I didn't want to pay for it yet. So I stacked up [the free plans of a few different tools](/writing/using-ai-every-day-without-spending-a-dollar).

It worked well, until one of them stopped halfway through something. So I built Rashun, as in "ration". These days I happily pay for AI, and I still use it.

## What it does

Rashun sits in your Mac's menu bar and shows a small ring for each tool, so one glance tells you what's left. Click it for the details, or open the history to see how quickly you're going through it and when you're likely to run out. It also sends you a notification before you do.

It works with Amp, Claude, GitHub Copilot, Codex, Cursor and Gemini. If you're on Linux or Windows, there's [a CLI](/writing/taking-rashun-cross-platform).

## How I use it now

AI is a huge part of how I work, so I've put more into it as the year's gone on. By the middle of 2026 I was paying US$20 a month for Codex, OpenAI's coding tool, and for many months now I've been on the US$100 plans, switching between ChatGPT and Claude. The team at Amp also kindly gave me a subscription, which Rashun tracks too.

Bigger plans still have limits, so it's just as useful. It works the other way as well. If there's plenty left before a reset, I know I can take on something big.

## What was hard

Most of these tools don't offer a proper way to ask how much you have left, so I had to work out each one separately.

Predicting when you'll run out is harder than it sounds. Nobody works at the same pace all day, every day, so a simple average is usually wrong. Rashun learns the days and hours you use each tool, and works it out from there.

## Where it's at

It's free and open source. A friend of mine uses it too, and added support for Claude.
