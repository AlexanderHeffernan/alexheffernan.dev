---
title: Rashun
tagline: Know your AI quota before you burn through it.
description: >-
  A macOS menu bar app and cross-platform CLI that tracks AI coding tool usage
  across Amp, Claude, Copilot, Codex, Cursor and Gemini, with history, forecasts and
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

## The problem

Came out of my summer internship at Autohive used to having the best AI coding tools on tap. Back at uni I couldn't justify paying for them, so I stacked free tiers: Amp Free, Copilot through the education plan, and the Codex free tier. Kept running out. Amp most days, Copilot halfway through the month. I never knew what I had left until one cut me off.

Built Rashun to fix that. The first version took about five days, and v1.0.0 went out on 4 March 2026.

## What it does

Rashun sits in the macOS menu bar as a ring per metric showing how much quota is left. There's a history window with charts and a forecast of when each one runs out. It notifies you when you drop under a threshold, burn through a lot quickly, or are on pace to run out before the reset.

It tracks six tools: Amp, Claude, GitHub Copilot, Codex, Cursor and Gemini CLI. Amp shells out to the amp CLI, Copilot borrows the token from gh, and Claude and Gemini read the sign-in their own CLIs already saved. Adding a source is one Swift file.

There's also a CLI with JSON output that runs on macOS, Linux and Windows, built on the same core as the app. Devices can sync their history with each other over a local network.

## What was hard

First mistake was assuming one tool meant one number. Then Gemini turned up with five models, each with its own quota. Fixing that touched the menu bar, notifications, the chart and settings.

Auth was the fiddliest part. Claude's usage endpoint isn't documented and is tightly rate limited, so Rashun asks at most once every five minutes and shares a cache between the app and the CLI. Its tokens also expire every few hours, and refreshing them carelessly would sign you out of Claude Code. Rashun now takes the same lock Claude Code uses, checks whether something else already renewed the token, and writes the new one back where Claude Code expects it.

Forecasting started as a straight line through recent usage. In July I added a smart mode that weights the projection by the days and hours you actually use each tool, and turns it into a push or conserve suggestion.

Linux and Windows meant pulling the shared logic out of the Mac app into a core library, then fixing networking, Windows process launching and ARM Linux installs. CI runs the core and CLI tests on all three.

## Where it's at

72 releases so far, the latest being v1.1.14 in December. Release files have been downloaded 645 times, and a few people have contributed, including the Claude source. Linux and Windows only get the CLI for now.

I wrote about [using AI every day without spending a dollar](/writing/using-ai-every-day-without-spending-a-dollar) and [taking Rashun cross-platform](/writing/taking-rashun-cross-platform).
