---
title: HomeStagedIT API
tagline: The API behind HomeStagedIT's mobile app, built for my honours project.
description: >-
  The API that connects HomeStagedIT's mobile app to the data its customers already had. I built it for my honours project, and it now handles about 124k requests a month.
date: 2026-03
status: live
kind: Honours project · Production API
featured: 4
icon: /logos/homestagedit.svg
accent: '#f5a623'
cover: /projects/homestagedit.webp
links:
  site: https://homestagedit.com
  siteLabel: Visit HomeStagedIT
stack: [C#, .NET 10, Minimal APIs, EF Core, SQL Server, Azure, JWT, OpenAPI]
metrics:
  - value: 124k
    label: live requests in 30 days
  - value: '167'
    label: API operations
media:
  - src: /projects/homestagedit-api/film.mp4
    poster: /projects/homestagedit-api/film.webp
    audio: true
    alt: A short film of how the API sits beside the existing web platform, from the shared data to live use and the web platform moving over
  - src: /education/honours-poster-full.webp
    alt: My honours poster, An API for the Incremental Modernisation of HomeStagedIT
---

## The problem

HomeStagedIT makes software for home staging companies, the people who furnish houses before they're sold. It started as a web platform they use in their browser, and customers needed a mobile app as well.

The trouble was that everything lived inside that web platform. An app had no way to get to the jobs, furniture or calendars. It needed an API that both could use.

That became my [honours project](/education/honours-poster-full.webp) at Victoria University of Wellington. Cara Lill built the [app](/projects/homestagedit-mobile) for hers, and I built the API behind it.

## Working beside a live platform

Companies were using the web platform every day, so I couldn't stop it or rearrange its data. The API had to use the same database, and a change made in the app had to show up on the web platform, and the other way round.

Most of the rules about how the business works were buried in the web platform's code, so I had to dig them out and understand them before I could build on top of them.

## Getting the design right

Cara and I agreed on what the API would do before either of us built much, and wrote it up as a shared OpenAPI spec. That let us work at the same time without waiting on each other.

Two things mattered most. One company should never see another's data, so every request is limited to the company that's signed in. And finishing a job changes a lot at once, like the furniture, the calendar and the emails. It all happens in one database transaction, so nobody ends up with a half-finished job.

## Checking it works

When I handed it in, it had 963 automated tests covering 92% of the code. I also load tested it locally with about 657,000 requests, and none of them failed.

The full [honours report](/projects/homestagedit-api/honours-report.pdf) covers the design and testing in detail.

## Going live

Staging companies now use the API every day through the app. I built a dashboard so we can see how it's going, and in the 30 days to 13 December 2026 it handled 123,631 requests.

The dashboard shows which parts are slow or failing, often before anyone has to tell us. My coding agents can read it too, so I can ask one what's going wrong and it checks the real numbers before it answers.

That's the part I'm proudest of. I can open it up and see something I built for uni helping real people get their work done.

## What's next

The web platform is starting to move onto the API as well. Its dashboard and notifications already have, and the rest can follow one piece at a time, only where it's worth it, without a big risky rewrite.

I still look after the API. The code belongs to HomeStagedIT, so it's private.
