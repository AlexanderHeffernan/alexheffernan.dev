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
accent: '#a4ae8f'
cover: /projects/homestagedit-mobile.webp
icon: /logos/homestagedit.svg
motion: /projects/motion/homestagedit-mobile.mp4
links:
  site: https://homestagedit.com
stack: [React Native, Expo, TypeScript, .NET, SQL Server, Azure]
media:
  - src: /projects/homestagedit-mobile/film.mp4
    poster: /projects/homestagedit-mobile/film.webp
    audio: true
    alt: A launch film of the app, from the dashboard and map to planning, picking and adding new stock
  - src: /projects/homestagedit-mobile/jobs-photos.webp
    alt: The jobs list, a job's delivery photos and an item's details
  - src: /projects/homestagedit-mobile/plan-pick.webp
    alt: Planning a room from stock, picking it for the truck, and the day's calendar
  - src: /projects/homestagedit-mobile/dashboard.webp
    alt: The dashboard, with jobs won and lost by month
  - src: /projects/homestagedit-mobile/add-stock.webp
    alt: Adding new stock, with the category and tags suggested by AI
---

HomeStagedIT makes software for home staging companies. Their teams use the mobile app on job sites to plan jobs, pick stock, check what's going into each room and keep the calendar moving.

Cara Lill built the app for her honours project while I built the [API](/projects/homestagedit-api) it runs on for mine. I'd spent years in the legacy website, so a lot of my part early on was explaining how the business actually works and keeping the API contract, responses and filters in step with what the app needed for planning, picking, inventory and the calendar.

## After the handover

Took the app on in October 2026 and have made 95 commits to it since. Along the way I've added:

- **An admin area.** Company settings, users and permissions, rooms, job types, categories, packages and email templates. All of that used to need the legacy website.
- **Notifications.** An inbox, preferences and push on iOS and Android, wired through the API.
- **Search and contacts.** One search across jobs, stock and contacts, and a contacts workspace.
- **An agent portal** and agent account admin.
- **Job photos.** Capture on site with queued uploads, and AI suggestions when adding stock.
- **Dashboards, delivery and closed-job flows, address autocomplete and issue reports.**

The code belongs to HomeStagedIT, so it's private. The screens here use made-up data.
