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
featured: 4
icon: /logos/homestagedit.svg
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
media:
  - src: /education/honours-poster-full.webp
    alt: My honours poster, An API for the Incremental Modernisation of HomeStagedIT
  - src: /projects/homestagedit.webp
    alt: HomeStagedIT
---

HomeStagedIT is a multi-tenant platform home staging companies use to run their jobs, inventory, calendars and contacts. When I started, everything went straight to a shared SQL Server database through a legacy WebForms site. The new mobile app needed a proper backend, and the business needed to modernise without a risky rewrite.

For my [honours project](/education/honours-poster-full.webp) I built the .NET 10 API the mobile app uses today.

## What made it hard

- **Living next to a legacy system.** The API shares the database and image storage with a site that still runs most of the business. No renaming, retyping or dropping columns, and every schema change gets checked against both.
- **Identity across both.** Staff sign in to the API with JWTs, but their permissions still have to match the legacy site. I built a permission model with a legacy admin fallback, and a session exchange so the old site can call the API safely.
- **Real people on job sites.** Staging teams use it with patchy connections, uploading photos and moving inventory between rooms, so latency and failures matter.

## How I built it

I kept an Architecture Decision Record for every big choice: REST over GraphQL, feature folders, EF Core, error-mapping middleware, client time zones and image storage. They ended up being the best documentation for both my markers and the agents I worked with.

The tests run against in-memory SQLite and fake storage, so they need no Docker or cloud credentials. I submitted it with **963 passing tests and 92% line coverage**, plus DevSkim and Gitleaks scans with every finding reviewed.

I also built a dashboard for it into the legacy site admin, and later gave my Amp agents read-only access through a plugin. Now I can ask an agent about production errors and latency the way I'd ask a teammate.

## Since then

I still look after it. I've since added address lookup, weather, inventory category controls and push notifications across the API, the app and the legacy site. The code belongs to HomeStagedIT, so it's private.
