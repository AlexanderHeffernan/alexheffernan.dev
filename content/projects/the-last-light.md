---
title: The Last Light
tagline: Hold a failing floodlit outpost against an endless horde.
description: >-
  A browser-playable pixel-art survival shooter built with Phaser and
  TypeScript, with dynamic lighting, projected shadows, an escalating wave
  director and a global leaderboard.
date: 2026-08
status: live
kind: Browser game · Open source
featured: 6
accent: '#ff4d4d'
cover: /projects/the-last-light.webp
github: AlexanderHeffernan/TheLastLight
motion: /projects/motion/the-last-light.mp4
icon: /logos/the-last-light.png
links:
  site: https://thelastlight.alexheffernan.dev
  repo: https://github.com/AlexanderHeffernan/TheLastLight
stack: [Phaser, TypeScript, Node.js, Docker, Raspberry Pi]
media:
  - src: /projects/the-last-light/gameplay.mp4
    poster: /projects/the-last-light/gameplay.webp
    alt: A minute of gameplay, from a supply drop to a flare-lit firefight
  - src: /projects/the-last-light/boss.mp4
    poster: /projects/the-last-light/boss.webp
    alt: The Breaker boss fight
  - src: /projects/the-last-light/hero.webp
    alt: The Last Light title art
---

Started as a weekend project. You hold a failing floodlit outpost against an endless horde, using barrels, floodlights, supply drops and flares to last long enough to make the leaderboard.

The asset set is deliberately small, so the lighting does most of the work: dynamic darkness, directional floodlights, projected shadows, and crimson flares that light up the whole map. The monster sounds are procedural.

You can also play a private duo with a friend. The host's browser runs the game and sends it to the other player over WebRTC.

It's open source and runs as a Docker image on my Raspberry Pi.
