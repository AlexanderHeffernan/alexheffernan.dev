---
title: Stoke
tagline: Your GitHub streak, in your menu bar or system tray.
description: >-
  A small macOS menu-bar and Windows tray app for keeping your contribution
  streak alive, chasing personal bests and seeing what the people you follow
  are building. One web UI, a Tauri shell, no backend.
date: 2026-10
status: live
kind: macOS & Windows app · Open source
featured: 5
accent: '#3ddc84'
cover: /projects/stoke.webp
icon: /logos/stoke.webp
github: AlexanderHeffernan/Stoke
motion: /projects/motion/stoke.mp4
links:
  site: https://stoke.alexheffernan.dev
  repo: https://github.com/AlexanderHeffernan/Stoke
stack: [Tauri, Rust, TypeScript, GitHub GraphQL]
media:
  - src: /projects/stoke/film.mp4
    poster: /projects/stoke/film.webp
    audio: true
    alt: A short film of Stoke saving a streak at 11:59 PM, then chasing a new daily best
  - src: /projects/stoke/popover.webp
    alt: The Stoke popover with today's count, the streak and the contribution grid
  - src: /projects/stoke/streak-grid.webp
    alt: The streak and a year of contributions
  - src: /projects/stoke/favourites.webp
    alt: Favourites and a team leaderboard
  - src: /projects/stoke/settings.webp
    alt: Settings, with themes, menu bar styles and celebrations
  - src: /projects/stoke/windows-tray.webp
    alt: Stoke in the Windows system tray after a new daily best
  - src: /projects/stoke/celebration.webp
    alt: The celebration when a push lands
---

Stoke started as a little Mac menu bar app for keeping an eye on my own GitHub contributions. Adding a few friends so I had someone to chase made it a lot more fun, and it grew from there.

Now it runs on macOS and Windows, with six menu bar styles, a dashboard you can rearrange, a leaderboard for people you follow, and celebrations that only go off once GitHub confirms new activity.

One codebase builds both apps. The dashboard is a web UI, and a small Tauri shell in Rust handles the tray, notifications, launch at login and signed updates. No subscriptions, analytics or servers.

The website's hero runs the real app on sample data, so you can click around before installing it.
