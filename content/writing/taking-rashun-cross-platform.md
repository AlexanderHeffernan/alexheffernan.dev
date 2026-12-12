---
title: "Taking Rashun Cross-Platform: CLI on macOS, Linux, and Windows"
description: Rashun started as a macOS-only menu bar app. This week I refactored
  it into three modules, built a cross-platform CLI, and started thinking about
  what happens when AI agents can check their own quota.
date: 2026-03-13
tags:
  - AI
  - Software Development
  - Developer Tools
  - open-source
  - swift
  - cross-platform
cover: /writing/taking-rashun-cross-platform/cover.webp
coverAlt: The Rashun CLI showing the same AI usage status in macOS, Ubuntu and PowerShell terminals
---

Last week I wrote about building Rashun and the free-tier stack I use to access top AI models without paying for any of them. The response was great — but one reaction kept coming up: "Cool, but I'm not on macOS."

Fair. So I spent this week making it cross-platform.

## Swift Runs Where?

Rashun is built in Swift. When I started the project, I assumed that meant macOS only — Swift is Apple's language, it powers iOS and macOS apps, and that's where my experience with it ends. But when I started looking into cross-platform support, I discovered that Swift has had Linux support for years, and Windows support has been maturing steadily. The core language and standard library work across all three platforms. It's the Apple-specific frameworks — AppKit, SwiftUI, the macOS menu bar APIs — that are platform-locked.

That meant the question wasn't "can I make this cross-platform?" but "how much of my code is actually platform-specific?"

The answer: less than I expected. The source fetching logic, the usage models, history storage, forecasting, notification rules — none of that is inherently tied to macOS. It was written in a macOS app, tangled up with UI code and Apple frameworks, but the core logic was portable. I just had to extract it.

## The Refactor

The original codebase was a single module: one macOS app with everything in it. The refactor split it into three:

- **`RashunCore`** — all the shared, platform-independent logic. Source fetching, usage models, history storage, forecasting, notification rules, update checking. Anything that doesn't touch a UI framework lives here.
- **`RashunApp`** — the macOS menu bar app. It imports RashunCore and wraps it in SwiftUI and AppKit for the full desktop experience: menu bar rings, usage charts, preferences, notifications.
- **`RashunCLI`** — a new cross-platform terminal interface. It imports RashunCore and presents the same data through a terminal-friendly output.

Extracting `RashunCore` was the hard part. The original app code had logic woven through view models, UI callbacks, and macOS-specific patterns. Untangling what was genuinely platform-specific from what just happened to live in a platform-specific context took most of the week. Every time I pulled something into `RashunCore`, I'd find another dependency on an Apple framework that needed to be abstracted or replaced.

Once `RashunCore` was solid, building the CLI on top of it was surprisingly straightforward. The same source structs, the same fetching logic, the same usage models — just a different presentation layer. That's exactly what I was hoping for.

![cli](/writing/taking-rashun-cross-platform/figure-1.webp)

## Testing on Real Hardware

Getting CI/CD set up to test across all three platforms was its own challenge. GitHub Actions supports macOS, Linux, and Windows runners, so I built a pipeline that runs the full test suite on all three, plus a macOS-specific build and smoke test for the app. When everything passed in CI, I felt pretty good about it.

Then I got my hands on actual Windows and Linux machines. Things broke.

CI environments are clean, predictable, and pre-configured. Real machines are not. Issues that didn't surface in a containerised runner showed up immediately on real hardware — path handling differences, shell environment assumptions, install script edge cases. There's no substitute for actually sitting in front of the machine and running through the full install-and-use flow yourself.

I tracked down each issue, fixed them, and the CLI is now tested and working on macOS, Linux, and Windows. The CI pipeline catches regressions, but the initial validation had to happen on real devices.

## What's Cross-Platform Now (And What Isn't)

The macOS app is still the full experience — menu bar rings, usage history charts with forecasting, configurable notifications, preferences UI, auto-updates. That hasn't changed.

The CLI works on all three platforms and gives you the same source data from a terminal:

```
rashun                         # all sources
rashun status copilot          # specific source
rashun status copilot --json   # machine-readable output
```

Of the four built-in sources, three work cross-platform: Amp, Copilot, and Gemini. Codex is currently macOS-only because Codex itself only runs on macOS — Rashun reads from its local session logs, so there's nothing to fetch on other platforms.

If you're a developer with experience building native desktop apps on Windows or Linux, the `RashunCore` module is there for you. It contains all the logic you'd need — source fetching, usage tracking, history, forecasting, notifications. The project is open source. I'd genuinely love to see someone build a native Windows or Linux app on top of it.

## On Sources

Rashun ships with four AI sources: Amp, Copilot, Codex, and Gemini. I know there are plenty more out there — Claude, Cursor, and more. And the sources that are shipped have only been tested against free-tier plans.

The honest reason I haven't added more: I'm a student, and I don't have the budget to sign up to every AI tool just to reverse-engineer how to fetch their usage data. Each source requires figuring out where the usage information lives — sometimes it's a CLI command, sometimes it's an undocumented API, sometimes it's a local log file — and you need an active account to do that work.

But I designed the architecture specifically so that adding a new source is trivial. It's a single Swift file conforming to the AISource protocol:

```
struct ClaudeSource: AISource {
    let name = "Claude"
    let requirements = "Claude CLI installed and authenticated."
    let metrics = [AISourceMetric(id: "claude", title: "Claude")]

    func fetchUsage(for metricId: String) async throws -> UsageResult {
        // Fetch remaining and total quota
        return UsageResult(remaining: 80, limit: 100)
    }
}
```

Drop that file into `Sources/RashunCore/AISources/`, run the build script, and it's automatically discovered and registered. No wiring, no configuration changes. If you use a tool that Rashun doesn't support yet and you're willing to figure out how to fetch the data, contributions are very welcome.

## What's Next: AI Agents That Know Their Own Limits

This is something I want to work on next week, and I'm genuinely curious what people think about it.

Right now, AI agents have no awareness of their own quota. You're deep in a conversation with Amp or Copilot, the agent is mid-task, and suddenly it gets cut off because you've hit your usage limit. No warning, no graceful handoff, no summary of where things stand. You just lose the thread.

What if the agent could check?

The idea is to build an AI agent skill or MCP server for Rashun. An agent like Amp could query Rashun mid-conversation — "How much usage do I have left?" — and get back real data. If it sees the quota is running low, it could:

- Warn you before it gets cut off, instead of dying mid-sentence.
- Summarise the conversation so you can hand it off to another agent without losing context.
- Suggest which agent to switch to, since it has full visibility into your remaining quota across all sources through Rashun.

The CLI already supports `--json` output, which means the data layer is there. The `rashun status --json` command returns structured usage data for every source — remaining quota, total limits, percentages. An agent skill or MCP server would just need to call that and interpret the result.

I haven't started building this yet — it's a next-week project. But the more I think about it, the more it feels like the kind of thing that could meaningfully change how agents behave under constraints. I'd love to hear whether this resonates with anyone, or if there are angles I'm not seeing.

## Try It

Rashun is open source and installs with one command.

macOS/Linux:

```
curl -fsSL https://raw.githubusercontent.com/alexanderheffernan/rashun/main/install.sh | bash
```

Windows (PowerShell):

```
irm https://raw.githubusercontent.com/alexanderheffernan/rashun/main/scripts/install/windows.ps1 | iex
```

Check it out on GitHub, or read more on the project page.

If you try it and something breaks, I want to hear about it. And if you're interested in contributing — whether that's a new AI source, a Linux or Windows app, or thoughts on the agent skill idea — reach out or open a PR.
