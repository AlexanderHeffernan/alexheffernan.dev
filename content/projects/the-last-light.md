---
title: The Last Light
tagline: Hold a failing floodlit outpost against an endless horde.
description: >-
  A zombie survival game you can play in your browser, on your own or with a friend. Hold your outpost through the night and see how long you last.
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

You're holding a small outpost at night, with four floodlights and a torch. Zombies come out of the dark in bigger and bigger waves. Last long enough and you make the leaderboard.

It's free, it runs in your browser, and you can play on your own or with a friend.

## Why I made it

I wanted to see how good AI had become at making pixel art. I'd been building a pipeline for it, and a game was the best way to put it to the test. It started as a weekend project and grew from there.

An AI model paints a detailed picture of what I'm after, like a zombie or a wrecked truck. My pipeline then turns that into proper pixel art, with a small set of colours and clean edges, at the size the game needs. I look at how it turned out, ask for changes and go again until it's right.

The characters, zombies, bosses, scenery and effects in the game were all made this way.

## Lighting

Most of the map is in darkness. You only see what the floodlights, your torch or an explosion happens to light up, and everything throws a shadow.

Darkness is only fun if you can push it back, so every so often you get a flare. Launch it and the whole map glows red, and you finally see what's been coming. Then, a few waves in, the power fails and your floodlights nearly go out.

## Making it harder

A survival game stops being scary once you know you'll survive. Giving ordinary zombies more health would only make them a chore to shoot, so bosses turn up instead. The first arrives at wave five, and there are four in total, each with its own way of attacking. Survive long enough and they start turning up together.

## Sound

I made the soundtrack with Suno, an AI music generator. AI models have become really capable at this. You describe the feeling you're after, in this case desperate and a bit tragic, and get back a full track that fits. Each boss has its own music too.

The gunshots, explosions and zombie groans are created in code as you play, so no two groans sound quite the same.

## Playing with a friend

You can team up with a friend and hold the outpost together, each from your own computer or phone.

The two browsers connect directly over WebRTC. One hosts the game and sends the other an update 20 times a second, so you both see the same zombies in the same places.

The hard part was shooting. If the second player had to wait for the host to confirm every shot, their gun would feel slow. So they see their hits straight away, and the host confirms them a moment later.

## How it runs

The game is hosted on my Raspberry Pi, and the code is open source.
