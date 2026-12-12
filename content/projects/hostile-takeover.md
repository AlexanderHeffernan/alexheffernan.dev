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
links:
  repo: https://github.com/AlexanderHeffernan/HostileTakeover
stack: [TypeScript, PixiJS, Node.js, WebSockets]
---

You’ve got 30 seconds to build an office before the company next door can start flinging snacks at it. Desks earn more money higher up, but lose the rooms holding them up and the whole lot comes down.

I made it so you can play against the computer or send a friend a four-letter code. You both see your own tower on the left. The server runs a single match and the clients draw it from opposite perspectives.

## Playing a match twice

The server logs each match so I can replay it from its starting seed and check the outcome. It’s quite handy being able to reproduce what happened when an entire office disappears at once.
