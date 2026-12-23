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
  - src: /projects/the-last-light/trailer.mp4
    poster: /projects/the-last-light/trailer.webp
    audio: true
    alt: A trailer cut from a real run, from holding the outpost through the power failure to bringing down the Breaker and the Lurker
---

The Last Light is a small top-down survival shooter. You hold a floodlit outpost at night while the horde comes in from the dark. Runs are short, and the goal is to last long enough to get on the leaderboard. It's free in the browser, solo or with a friend.

Started it in August with Phaser and TypeScript. The art set is small on purpose, so the lighting and sound have to do most of the work.

## Lighting

The whole arena sits under a dark layer. Every frame the game cuts light back out of it: four floodlights pointed at the middle, your torch, explosions, and burning zombies. You, the zombies, the barrels and the outpost all throw shadows away from each light.

Then there are flares. The generator makes one every 45 seconds or so. Launch it and the whole map goes red for 14 seconds, so you can finally see what's coming. Around wave 4 the power fails and the floodlights drop to almost nothing.

## Sound

There are no sound effect files. Gunshots, explosions and alarms are built in the browser from oscillators and filtered noise. Zombie groans are too, with a different voice for each type and a cap on how many play at once so big waves don't turn into mush. Each of the four bosses has its own music track.

## The wave director

A new wave starts every 26 to 34 seconds. Each one spawns faster, sends a bigger horde, and opens up more edges of the map. Every fifth wave brings a boss: the Breaker, the Lurker, the Furnace, then the Spitter. After that they turn up in pairs and threes, and at wave 45 all four come at once.

## Playing with a friend

Duos came in September. There's no game server. One player's browser runs the game and sends the state to the other over WebRTC, 20 times a second. The guest's view runs 100 ms behind so movement stays smooth, and their shots and hits are predicted locally so it doesn't feel laggy. Getting explosions, deaths and music to line up on both screens took a lot of fixes.

## Hosting

It runs on my Raspberry Pi. Every push to main builds a Docker image for ARM and x86 with GitHub Actions. A small Node server hosts the game, the leaderboard and the duo rooms, and keeps scores in a JSON file.

The trailer is a real run. A bot played a seeded game, which was then replayed frame by frame in headless Chrome with the game's own sound.
