---
title: Hostile Takeover
tagline: Two office towers, one winner and a lot of flying snacks.
description: A two-player pixel art tower game with real-time multiplayer, computer opponents and deterministic replays.
date: 2026-12
status: alpha
kind: Browser game · Open source
accent: '#6abafa'
cover: /projects/hostile-takeover.webp
github: AlexanderHeffernan/HostileTakeover
featured: 7
motion: /projects/motion/hostile-takeover.mp4
icon: /logos/hostile-takeover.png
links:
  repo: https://github.com/AlexanderHeffernan/HostileTakeover
stack: [TypeScript, PixiJS, Node.js, WebSockets]
media:
  - src: /projects/motion/hostile-takeover.mp4
    poster: /projects/motion/hostile-takeover.webp
    alt: Two towers trading snacks mid-match
  - src: /projects/hostile-takeover.webp
    alt: A match in Hostile Takeover
---

I made this over a weekend with Opus 5.5. Making games with AI is a lot of fun.

You get 30 seconds to build an office before the company next door starts flinging snacks at it. Desks earn more the higher they are, but lose the rooms holding them up and the whole lot comes down.

Play the computer on Easy, Normal or Hard, or send a friend a four-letter code. You always see your own tower on the left. The server runs one match and each browser draws it from its own side.

## Playing a match twice

The server logs every match, so I can replay it from its starting seed and check the result. Handy when an entire office disappears at once and I want to know why.
