---
title: HomeStagedIT Mobile
tagline: The app staging teams use on site, and the API I built behind it.
description: >-
  The iOS and Android app home staging teams use to run jobs and inventory on
  site. I built most of the admin area and push notifications, and the .NET API
  it runs on.
date: 2026-03
status: live
kind: iOS & Android app · HomeStagedIT
featured: 3
accent: '#6d765d'
cover: /projects/homestagedit-mobile.webp
icon: /logos/homestagedit.svg
motion: /projects/motion/homestagedit-mobile.mp4
links:
  site: https://homestagedit.com
stack: [React Native, Expo, TypeScript, .NET, SQL Server, Azure]
media:
  - src: /projects/homestagedit-mobile/jobs.mp4
    poster: /projects/homestagedit-mobile/jobs.webp
    alt: Opening a staged job from the jobs list and scrolling its details
  - src: /projects/homestagedit-mobile/photos.mp4
    poster: /projects/homestagedit-mobile/photos.webp
    alt: Swiping through a job's room photos and captions
  - src: /projects/homestagedit-mobile/inventory.mp4
    poster: /projects/homestagedit-mobile/inventory.webp
    alt: Opening an armchair from the inventory grid
  - src: /projects/homestagedit-mobile/calendar.mp4
    poster: /projects/homestagedit-mobile/calendar.webp
    alt: The week of deliveries, pickups and viewings
  - src: /projects/homestagedit-mobile/screens-jobs.webp
    alt: The jobs list, a job's details and its photos
  - src: /projects/homestagedit-mobile/screens-inventory.webp
    alt: Inventory, an item's details and the day's calendar
---

HomeStagedIT makes software for home staging companies. Their teams use the mobile app on job sites to check what's going into each room, move furniture between jobs, and keep track of what's been sold or retired.

Cara Lill built the original app. I built the [.NET API](/projects/homestagedit-api) it runs on for my honours project, and I've been working on the app itself ever since.

## What I've built in the app

- **The admin area.** Company settings, users and permissions, rooms, job types, categories, packages, email templates and client details. All of that used to need the legacy website.
- **Push notifications.** The whole pipeline across the API, the app and the legacy site, with device management and a test button so people can check it works.
- **Inventory flows.** Retiring and selling items, copying them between jobs, and hiding inactive categories without losing their history.

The code belongs to HomeStagedIT, so it's private. The screens here use made-up data.
