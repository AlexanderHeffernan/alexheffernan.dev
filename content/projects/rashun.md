---
title: Rashun
tagline: Know your AI quota before you burn through it.
description: >-
  A macOS menu bar app and cross-platform CLI that tracks AI coding tool usage
  across Amp, Claude Code, Copilot, Codex and Gemini, with history, forecasts and
  notifications. I built the first version solo in five days.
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

As a student I was stacking the free tiers of a few coding agents, and kept running out at the worst moment. Rashun puts every quota in one place: rings in the menu bar, a history graph, a forecast for when you'll run out, and a notification before you do.

It tracks Amp, Claude Code, Copilot, Codex and Gemini. I built the first version on my own in five days.

Later I split the shared logic out of the Mac app and added a CLI for macOS, Linux and Windows, with JSON output so scripts and agents can check usage too. A few other developers use it, and some have contributed fixes.

I wrote about [using AI every day without spending a dollar](/writing/using-ai-every-day-without-spending-a-dollar) and [taking Rashun cross-platform](/writing/taking-rashun-cross-platform).
