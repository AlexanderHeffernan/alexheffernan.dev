---
title: HomeStagedIT API
tagline: The production .NET API I built for my honours project.
description: >-
  Built for my honours project with HomeStagedIT, this .NET 10 API runs in
  production behind their mobile app, alongside a legacy website and the same
  database. 963 tests at 92% coverage, and about 124k live requests a month.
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
    label: live requests in 30 days
  - value: '167'
    label: API operations
  - value: '963'
    label: automated tests
  - value: 92%
    label: line coverage
media:
  - src: /projects/homestagedit-api/film.mp4
    poster: /projects/homestagedit-api/film.webp
    audio: true
    alt: A short film of how the API sits beside the old website, from the shared data and one-transaction jobs to live use and the website moving over
  - src: /education/honours-poster-full.webp
    alt: My honours poster, An API for the Incremental Modernisation of HomeStagedIT
---

## The problem

HomeStagedIT helps home staging companies manage jobs, inventory, contacts and schedules. All of it ran through an ASP.NET Web Forms website, with business rules and database queries spread through the page code. Customers wanted a mobile app. There was nothing for a phone to talk to.

My [honours project](/education/honours-poster-full.webp) at Victoria University of Wellington was the backend for that app. Cara Lill built the [app](/projects/homestagedit-mobile) as her honours project, and I built the API it calls.

The full [honours report](/projects/homestagedit-api/honours-report.pdf) goes into the design and evaluation in more detail. I've blacked out a few details about the live system's security.

## Working beside a live system

The catch was that the website had to keep running on the same SQL Server database and image storage. So no renaming columns and no reshaping old tables. Spent the first weeks auditing how the website used the database and digging the business rules out of its pages.

The API maps clean C# names onto the old columns and keeps anything new, like refresh tokens, permissions and telemetry, in its own tables. Images keep the website's per-customer layout, so a photo uploaded from either side works on both.

## Design

Started with an OpenAPI contract: 167 operations across 11 domains. Cara and I both worked from it, so the app and the API could be built at the same time.

The API uses ASP.NET Core Minimal APIs, EF Core and feature folders. Each request gets its customer from a validated token, never from a parameter, and query filters keep it inside that customer's records. I wrote 25 decision records along the way, and they ended up being the best documentation for both my markers and the agents I worked with.

Some operations touch a lot at once. Finalising a job closes it, releases its inventory, removes calendar events, updates email schedules and records history. All of that commits in one transaction, so a failure rolls the lot back instead of leaving a half-finished job.

## Testing

At submission there were 963 tests, all passing, with 92% line coverage. They run on in-memory SQLite and fake storage, so they're quick but don't prove SQL Server behaviour.

For load I wrote seven k6 profiles against a local copy of the stack. They sent 657,064 requests with none failing, and p95 latency stayed between 38 and 66 ms. That was one laptop and synthetic reads, so it says little about Azure.

Security got an OWASP API Top 10 self-review plus DevSkim, Gitleaks and ZAP scans. The review also listed work still to do, like login throttling and hashing stored refresh tokens.

## Going live

The API runs on Azure App Service, with staging and production each paired to their own app build. I also added an API dashboard to the website's admin area. In the 30 days to 13 December 2026 it logged 123,631 live requests across 128 endpoints, averaging 239 ms.

The dashboard has already earned its keep. It caught package-list requests creeping toward the 30 second SQL timeout, which turned out to be tenant-code mappings that didn't match the old SQL types. Later I gave my Amp agents read-only access to it through a plugin, so now I can ask about production errors and latency the way I'd ask a teammate.

## The website starts moving over

Moving website features onto the API was in the original plan. The partners deferred it to focus on mobile, so I wrote a proposal for moving pieces across when the benefit justifies the cost. The API was built so any part of the website can switch over whenever it's ready.

Since November that's started. The website now signs in to the API with its existing session, and its dashboard, notifications and tips admin run through the API. In the 30 days to 13 December it made 9,879 calls to the API. Jobs, inventory and the other core workflows still live in the old pages, and they can move one at a time.

I still look after all of it. I've also added address lookup, weather, inventory category controls and push notifications across the API, the app and the website. The code belongs to HomeStagedIT, so it's private.
