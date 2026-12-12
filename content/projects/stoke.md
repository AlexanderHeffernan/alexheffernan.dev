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
featured: 3
accent: '#3ddc84'
cover: /projects/stoke.webp
icon: /logos/stoke.webp
github: AlexanderHeffernan/Stoke
links:
  site: https://stoke.alexheffernan.dev
  repo: https://github.com/AlexanderHeffernan/Stoke
stack: [Tauri, Rust, TypeScript, GitHub GraphQL]
---

Stoke started as GitGaze, a little Mac menu bar app I built to track my own GitHub contributions. It grew into a proper cross-platform app with six menu-bar styles, a dashboard you arrange, a leaderboard for people you follow, and celebrations that only fire once GitHub confirms new activity.

One codebase builds both apps: the dashboard is a bundled web UI, and a small Tauri shell in Rust handles the tray item, notifications, launch at login and signed updates. No subscriptions, analytics or servers.

The website's hero runs the real app on sample data, so you can click around before you install it. Its site deploys itself: a timer on my Raspberry Pi fast-forwards to `main` every minute.
