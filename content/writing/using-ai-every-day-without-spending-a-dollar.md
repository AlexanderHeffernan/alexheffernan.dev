---
title: How I Use AI Every Day Without Spending a Dollar — And Built a Tool to
  Make It Work
description: A practical breakdown of how I use Amp, Copilot, and Codex to
  access top-tier AI models every day without spending a dollar — and the menu
  bar app I built to make it all work.
date: 2026-03-05
updated: 2026-12-31
tags:
  - AI
  - Software Development
  - Developer Tools
cover: /writing/using-ai-every-day-without-spending-a-dollar/cover.webp
coverAlt: A large $0 beside three quota rings for Amp, Codex and Copilot around the Rashun icon
---

> **Update, December 2026:** I wrote this back in March, when I was a student getting by on free plans, and those plans may have changed since. These days I happily pay for AI. I've been on the US$100 plans for many months now, switching between ChatGPT and Claude, and the team at Amp kindly gave me a subscription too.
>
> [Rashun](/projects/rashun) is still useful day to day. Bigger plans have limits as well, so I check it to see which tool has the most left, and whether I've got room to take on something big before a reset.

I use AI coding tools every single day. Opus 4.6, GPT Codex 5.3, Claude Sonnet 4.6 — the same models that developers on $20–$200/month plans are using. And I'm not paying for any of it.

I'm not saying this to brag. I'm saying it because if you're a student or a developer on a budget, the barrier to using AI at a high level is lower than you think. You just have to be strategic about it — and I built a tool to help me do exactly that.

## The Problem

Earlier this year, I wrapped up a summer internship at Autohive where I had unlimited access to the best AI models through the best tooling. Claude Opus 4.6 with Amp and Claude Code, GPT Codex 5.3 — whatever I needed, whenever I needed it. Over those months, AI became a core part of how I work. Not as a replacement for thinking, but as a collaborator that lets me move faster, explore more ideas, and ship higher-quality code than I could alone.

Then I went back to university, and the unlimited access disappeared.

I wasn't willing to lose the skills I'd built, and I wasn't willing to stop growing. But I also wasn't going to spend hundreds of dollars a month as a student if I didn't have to. So I started assembling a stack of free tiers.

**Amp Free** gives you $10 of usage with Claude Opus 4.6 per day. **GitHub Copilot**, through the education plan, provides a monthly quota of premium interactions across basically any model. **Codex** offers a free tier with weekly rate limits that can be surprisingly generous on some days.

On paper, that's a lot of AI. In practice, it took about a week before I ran out of Amp every single day and blew through my entire Copilot quota halfway through the month. I was on the verge of giving in and paying for Claude Code when I had a different idea: what if, instead of paying for more, I just got better at managing what I already had?

That's how [Rashun](https://rashun.alexheffernan.dev) started.

## The Free-Tier Stack

Before I explain what I built, let me break down how the three tools actually complement each other — because the staggered reset windows are what make this work.

- **Amp Free** resets daily. You get $10 of Opus 4.6 usage every 24 hours. This is your heavy hitter — the model you reach for when a task requires deep reasoning, complex refactors, or multi-step problem-solving. But $10 goes faster than you'd think, so you have to be intentional about when you use it.

- **GitHub Copilot** (education plan) resets monthly. You get a fixed pool of premium interactions for the entire month. Different models have different cost multipliers — Opus 4.6 costs 3x per interaction compared to GPT Codex 5.3. This means your Copilot quota stretches much further if you use cheaper models for simpler tasks and save the expensive ones for when you genuinely need them.

- **Codex** resets weekly. Some days it's generous, some days it's tight. When it has capacity, it's excellent — medium reasoning mode handles most tasks well, and high reasoning is there for the complex ones.

The key insight is that these three sources have different reset cadences — daily, weekly, monthly — which means they naturally stagger. When one runs dry, another is usually available or about to refill. But only if you're paying attention.

## The Daily Workflow

Here's how I actually make decisions throughout the day.

If Codex has quota available, I'll usually start there. It's generous when it's generous, and medium reasoning handles most tasks. For simpler, more routine work — things that don't need deep reasoning — I'll use Claude Sonnet 4.6 or GPT Codex 5.3 through Copilot, typically in VS Code or via OpenCode. These models are very capable for straightforward tasks, and they're cheap on the Copilot quota.

When a task demands more — complex architecture decisions, tricky debugging, large-scale refactors — that's when I reach for Amp and Opus 4.6. The daily reset means I don't have to ration it across a whole month, but I do need to be conscious of how quickly I'm burning through the $10.

If I exhaust Amp and still have complex work left, I'll either use Opus 4.6 through Copilot (accepting the 3x multiplier hit) or try GPT Codex 5.3, which is genuinely capable and much cheaper on the Copilot quota.

The point isn't that this is seamless — there's friction when switching between tools, and sometimes a source cuts off mid-task. When that happens, I'll copy the relevant context from the conversation, paste it into another tool, and tell the new agent to continue where the last one left off. It's not perfect, but it works.

What makes all of this manageable is knowing, at any given moment, exactly where I stand across every source. And that's where Rashun comes in.

## What I Built

[Rashun](https://rashun.alexheffernan.dev) is a macOS menu bar app that tracks your AI coding tool quotas in one place. It polls each source on a timer and shows your remaining usage as ring icons in the menu bar — one glance and you know where you stand.

When you need more detail, click the icon for a dropdown with progress bars and percentages per source. Open the Usage History window for a multi-series chart with daily, weekly, and monthly views, plus forecast projections that estimate when each source will hit zero based on your current burn rate.

The notifications are what changed my behaviour the most. A notification telling me Amp is below 30% means I should wrap up the current task or switch to something simpler. A pacing alert saying I'm on track to exhaust Copilot before month-end prompts me to lean on cheaper models or shift to other sources. A spike alert telling me I just burned 50% of my Amp quota in five minutes makes me stop and think about whether I'm using AI efficiently for that task — or whether I should step back and think through the problem more carefully myself.

That last point matters more than it sounds. When you're paying attention to your consumption, you naturally become more intentional about *how* you use AI. More on that later.

## The Copilot Problem — And the "Oh Shit" Moment

One of the hardest parts of building Rashun was figuring out how to programmatically get Copilot's remaining usage.

If you want to check your Copilot quota manually, you go to GitHub's website, navigate to Settings, and find your "premium usage" number buried in a submenu. There's no public API for it. I searched extensively — both manually and with AI assistance — and came up empty. No documented endpoint, no CLI command, nothing.

I was close to dropping Copilot support entirely, which would have made the whole tool significantly less useful to me. But then I remembered something: the GitHub Copilot CLI displays your remaining usage in the corner after you send a message. If the CLI can access that data, the information has to be coming from *somewhere*.

I went back to searching for CLI flags or hidden commands that might expose quota data directly. Nothing. That's when the AI agent I was working with — Claude Opus 4.6 through Amp — had an idea I wouldn't have thought of: what if we look through the Copilot CLI binary itself and find how it's accessing the data?

I'll be honest — at that point I was ready to give up on the feature entirely. So my reaction was less "that's brilliant" and more "might as well try." I approved it, and the agent went to work. After about half an hour of digging through the binary, it found what it was looking for: an internal GitHub API endpoint that returns exactly the data I needed.

The implementation ended up being remarkably clean. Authenticate via `gh auth token`, then hit the endpoint:

```swift
var request = URLRequest(url: URL(string: "https://api.github.com/copilot_internal/user")!)
request.httpMethod = "GET"
request.addValue("Bearer \(token)", forHTTPHeaderField: "Authorization")
request.addValue("application/vnd.github.v3+json", forHTTPHeaderField: "Accept")
```

The response includes a `quota_snapshots` object with `premium_interactions` — containing your `remaining` count and total `entitlement`. Everything I needed.

Yes, `copilot_internal` in the path is a flag that this isn't a public API. It could change without notice. But it's been stable for over six months based on community usage, and Rashun's architecture makes swapping in a different implementation trivial — each source is a single file conforming to a protocol. If GitHub publishes a public endpoint tomorrow, it's a five-minute change.

But the moment that sticks with me isn't the endpoint itself — it's the process. I was stuck. I had exhausted every conventional approach. And the AI agent, given the right context about my problem, came up with a creative, unconventional solution that I wouldn't have reached on my own. That's what good AI collaboration looks like — not replacing your thinking, but extending it into territory you wouldn't have explored alone.

## The Unexpected Benefit of Constraints

Here's something I didn't expect: working within free-tier constraints has actually made me a more intentional AI user.

When you have unlimited access, there's a gravitational pull toward using AI for everything. Every small task, every trivial question, every piece of code you could have written in thirty seconds. It's efficient in the moment, but over time it can erode the deep engagement that makes you a better developer. I wrote about this tension [after my internship at Autohive](https://alexheffernan.dev/writing/using-ai-as-a-developer) — the risk isn't that AI replaces you, it's that you stop maintaining your own context and agency.

Free tiers impose a natural budget. When you know Amp resets tomorrow and you only have 20% left, you think harder about whether the next task really needs Opus 4.6 or whether you can handle it yourself. When you're watching your Copilot quota deplete on the usage chart, you start scoping your prompts more carefully — giving better context upfront, being more specific about what you need, reducing wasted back-and-forth.

Being forced to bounce between tools also keeps you aware of what you're doing and how you're doing it. You can't just open one tool and zone out for eight hours. Every switch is a small moment of reflection: what am I working on, what does this task actually need, and am I using the right tool for it?

There's an irony here. The developers most at risk of the "vibe coding" trap — generating code without understanding it — are arguably the ones with unlimited access. Constraints force intentionality, and intentionality is exactly what separates developers who use AI well from developers who are used by it.

I'm not saying everyone should use free tiers. If you can afford a subscription and you use AI responsibly, you should absolutely pay for the tools that make you productive. But if you're a student, or you're on a budget, or you're just starting to explore AI-assisted development — don't let the price tag stop you. The free tiers available right now are genuinely powerful. You just need to manage them.

## Try It Yourself

If any of this resonates, [Rashun](https://rashun.alexheffernan.dev) is open source and installs with one command:

```bash
curl -fsSL https://raw.githubusercontent.com/alexanderheffernan/rashun/main/install.sh | bash
```

It ships with support for Amp, GitHub Copilot, Codex, and Gemini CLI. Adding a new source is only [a single Swift file and a pull request](https://github.com/alexanderheffernan/rashun) away. If you're managing multiple AI tools and want to stop guessing where your quota stands, give it a try.

And if you're a student wondering whether you can keep up with AI without a subscription — you can. You just have to be strategic about it. That constraint might even make you better.
