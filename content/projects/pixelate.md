---
title: Pixelate
tagline: Turn visual references into deterministic, game-ready pixel art.
description: >-
  A desktop workstation and CLI for pixel art: brief, reference, pixelize,
  review, refine, export. Any coding agent can drive it through the same CLI a
  human uses.
date: 2026-08
status: in-progress
kind: Desktop app + CLI · Open source
accent: '#f472b6'
github: AlexanderHeffernan/Pixelate
links:
  repo: https://github.com/AlexanderHeffernan/Pixelate
stack: [Rust, Tauri, CLI]
---

I needed consistent pixel art for my games, and generated images never came out game-ready. Pixelate keeps briefs, references, settings, indexed pixels, immutable revisions and exports together in the game's repository. It never runs agents itself. Instead, an agent in its embedded terminal gets exactly the same capabilities as a person, through the `pixelate` CLI.
