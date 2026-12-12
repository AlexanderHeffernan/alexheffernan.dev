---
title: Why Better AI Development Might Mean More Iteration, Not Less
description: One-shotting entire features with AI is an appealing goal. But
  while building an automated email system with Amp, I found that shorter
  collaborative cycles surfaced better product decisions, enabled earlier course
  correction, and kept engineering judgement where it added the most value.
date: 2026-07-19
tags:
  - AI
  - Software Development
  - Developer Tools
  - AI Agents
  - Engineering Workflow
cover: /writing/better-ai-development-through-iteration/cover.webp
coverAlt: A spiral loop through discuss, investigate, decide, implement, test and refine, beside the words "Better software, built in loops."
---

You often see people sharing software they “one-shotted” with AI.

It is hard not to treat that as the goal: give an agent a feature, let it run through an autonomous loop until it considers the work complete, then come back to a finished implementation.

This weekend, I used Amp—my current coding agent of choice—with GPT-5.6 Sol while building an automated email system for an existing platform.

Rather than handing over the entire feature in one prompt, the work moved through a tighter collaborative cycle:

**Discuss → investigate → decide → implement → test → refine**

![](/writing/better-ai-development-through-iteration/figure-1.webp)

## Letting Working Software Reveal the Next Decision

Each cycle gave us something concrete to evaluate and naturally surfaced the next decision.

What should happen when a change to underlying data makes a scheduled email immediately due—send it, disable it, or ask the user?

When email clients block remotely hosted logos, should delivered emails embed them instead?

These were normal software decisions, but the best answers emerged from working implementations, real-world testing, and stakeholder feedback.

This approach let me resolve each question when it became relevant, rather than trying to predict every decision in a single prompt.

## Staying Involved Without Supervising Every Line

I remained involved throughout without supervising every line.

The agent accelerated investigation and implementation while I reviewed its work, provided domain context, incorporated stakeholder feedback, and guided key product and technical decisions.

The benefit was clear: important questions surfaced earlier, while changing direction was still easy.

The value was not simply that the work went through more iterations. It was that each cycle produced new evidence, feedback, and context before too much had been built around the wrong assumption.

## What This Means for Multiple Agents

This also changes how I think about working with multiple agents at once.

The opportunity may not be to hand several features away and wait for completed results. It may be to keep several workstreams moving in parallel, with frequent opportunities to review, redirect, and make the decisions that still require human judgement.

That creates a different role for the developer.

Instead of closely watching one agent complete one task, the developer can move between several pieces of work, contributing technical judgement and product context where they currently have the most leverage.

## As Autonomous Capability Expands

The amount of collaboration required already depends on the scope of the work.

Quick bug fixes and smaller features can often be handled autonomously, with little more than initial direction and a final review.

More complex features still benefit from close human-agent collaboration. As models improve, that boundary will keep moving upward—from implementation details, to whole features, to broader systems and products.

Collaboration does not disappear. It moves to the level where human judgement adds the most value.

For now, the goal may not be eliminating iteration.

It may be making each collaborative cycle faster and more useful: surfacing assumptions sooner, correcting course earlier, and avoiding expensive rework.


---

P.S. Yes, the images are AI-generated. I thought they captured the ideas nicely, so I decided to use them.
