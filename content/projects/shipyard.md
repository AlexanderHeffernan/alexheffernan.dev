---
title: Shipyard
tagline: A desktop shipping queue for local work and pull requests.
description: >-
  A desktop app that turns local Git work into pull requests with a coding
  agent writing the commit and PR, checks compatibility with main, and resolves
  semantic merge conflicts in an isolated worktree.
date: 2026-07
status: in-progress
kind: Desktop app · Open source
accent: '#60a5fa'
github: AlexanderHeffernan/Shipyard
links:
  repo: https://github.com/AlexanderHeffernan/Shipyard
stack: [Rust, Tauri, TypeScript, Amp, Codex, GitHub CLI]
---

When several agents work in parallel, the bottleneck becomes getting their work merged. Shipyard shows every piece of local work and every open pull request in one queue. One button asks your agent (Amp or Codex) to write the commit and PR, checks it against the latest default branch, pushes and opens it. If Git hits a semantic conflict, Shipyard creates an isolated worktree and has the agent resolve it before continuing.
