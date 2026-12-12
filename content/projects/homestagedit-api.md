---
title: HomeStagedIT API
tagline: The production .NET API I built for my honours project.
description: >-
  Built for my honours project with HomeStagedIT, this .NET 10 API runs in
  production behind their mobile app, alongside a legacy site and shared
  database. It handles around 124k requests a month, backed by 963 tests at
  92% coverage.
date: 2026-03
status: live
kind: Honours project · Production API
featured: 5
accent: '#f5a623'
cover: /projects/homestagedit.webp
links:
  site: https://homestagedit.com
stack: [C#, .NET 10, Minimal APIs, EF Core, SQL Server, Azure, JWT, OpenAPI]
metrics:
  - value: 124k
    label: requests in 30 days
  - value: 189 ms
    label: average response
  - value: '963'
    label: automated tests
  - value: 92%
    label: line coverage
---

HomeStagedIT is a multi-tenant platform that home staging companies use to run their jobs, inventory, calendars and contacts. When I started, everything talked straight to a shared SQL Server database through a legacy WebForms site. The new mobile app needed a proper backend, and the business needed a way to modernise without a risky rewrite.

For my [honours project](/education/honours-poster-full.webp) I built the .NET 10 API the mobile app uses today.

## What made it hard

- **Coexisting with a legacy system.** The API shares the legacy database and image storage with a site that still runs most of the business. No renaming, retyping or dropping columns. Every schema addition is reviewed against both systems.
- **Identity across two worlds.** Staff sign in through the API with JWTs, but permissions still have to match what the legacy site allows. I built a custom permission model with a legacy admin fallback and a session exchange so the old site can call the API safely.
- **Real users, real data.** Staging teams use this on job sites with patchy connections, uploading photos and moving inventory between rooms. Latency and failure modes matter more than elegance.

## How I built it

I kept an Architecture Decision Record for every significant choice: REST over GraphQL, feature folders, EF Core, exception-mapping middleware, client time zones, image storage. That turned out to be the best documentation for both my markers and the agents I worked with.

The test suite runs against in-memory SQLite and fake storage, so it needs no Docker or cloud credentials. The submitted artefact had **963 passing tests and 92% line coverage**, plus DevSkim and Gitleaks scans with every finding reviewed.

For observability I built a dashboard into the legacy SiteAdmin, and later gave my Amp agents read-only access to it through a plugin. I can now ask an agent about production errors and latency the same way I'd ask a teammate.

## Since submitting

I'm still the maintainer. Since the project finished I've shipped address lookup, weather, inventory category controls and a full push notification pipeline across the API, the Expo mobile app and the legacy site. All intellectual property belongs to HomeStagedIT, so the code is private.
