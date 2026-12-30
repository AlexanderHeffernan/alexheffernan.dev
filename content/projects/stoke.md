---
title: Stoke
tagline: Your GitHub streak, in your menu bar or system tray.
description: >-
  A small Mac and Windows app that shows your GitHub activity for the day, keeps your streak going, and lets you see how your friends are doing.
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
stack: [Tauri, Rust, JavaScript, GitHub GraphQL]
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

GitHub counts the contributions you make each day. Make one every day and you build up a streak, which is surprisingly motivating until you forget to check it.

Stoke keeps that number in front of you, in your Mac's menu bar or the Windows system tray. I built it to keep myself going, and to share with my friends.

## What it does

One click shows today's count, your streak and your personal best, next to the people you follow. When new work lands on GitHub, fireworks come together to form the number you just added.

You choose what goes in it, because different things motivate different people. You can race your own past years, or add a leaderboard for everyone on your team.

## Why friends matter

A streak on your own is easy to let slide. Seeing that a friend has already done more than you today is much harder to ignore. You can pin your favourite people to the top, and see how their day, week and year are going.

## What was hard

The menu bar only gives you a tiny space, and it has to look good and make sense at a glance. There are six styles to pick from, so you can find one you like having there all day.

Celebrations have to feel instant, and they have to be right. If you turn it on, Stoke notices when you push, then waits for GitHub to count it before it sets anything off.

## One app for Mac and Windows

Stoke started out only for Mac. I didn't want to look after two separate apps, so I rebuilt it with Tauri as one codebase that runs on both.

It's free and open source, with no tracking and nothing new to sign up for. You can try it on the website before installing it.
