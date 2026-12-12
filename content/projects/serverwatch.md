---
title: ServerWatch
tagline: Keep tabs on a Raspberry Pi from anywhere.
description: A Rust HTTPS agent and Vue PWA for CPU, RAM, disk and temperature metrics, alerts and remote power controls.
date: 2025-03
status: live
kind: Rust agent + PWA · Open source
accent: '#34d399'
github: AlexanderHeffernan/ServerWatch
links:
  site: https://serverwatch.alexheffernan.dev
  repo: https://github.com/AlexanderHeffernan/ServerWatch
stack: [Rust, Vue, TypeScript, PWA]
---

I set up a Raspberry Pi 5 to host my projects (including most of the ones on this page) and wanted a simple way to check on it remotely. A lightweight Rust agent exposes metrics over HTTPS; the PWA shows them, alerts on temperature and can reboot the Pi.
