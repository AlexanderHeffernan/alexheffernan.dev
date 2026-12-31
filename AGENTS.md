# alexheffernan.dev

Alex Heffernan's personal site. SvelteKit 3 (Svelte 5 runes), adapter-node, no database, no CMS.
**All content is plain files in `content/`.** Updating the site means editing a file, checking it, and shipping.

Alex will usually ask for things like "add X to my site", "I shipped Y", "turn this thread into a post".
Do the whole job: write it, verify it renders, commit, and (if he's asked you to ship) push to `main` and confirm it's live. See "Deploy".

## Content map

| What | File | Notes |
| --- | --- | --- |
| Intro, outlook, experience, education, links | `content/profile.yaml` | Keep the intro to two sentences. `headline` is for the social preview. |
| Projects | `content/projects/<slug>.md` | Front matter + Markdown body. Schema below. |
| Writing | `content/writing/<slug>.md` | Front matter + Markdown body. Schema below. |
| Previous portfolios | `content/archive.yaml` + `static/archive/<year>/` | Static snapshots, never edited. Listed under "Past versions" in the footer. |
| Résumé | `content/resume.pdf` | Served at `/resume.pdf`. One page, no phone number. |
| Images | `static/projects/`, `static/writing/<slug>/`, `static/images/` | WebP, max 1600px wide (`magick in.png -resize '1600x1600>' -quality 82 out.webp`). |

Everything is bundled at build time, so a change only goes live after a build and deploy.

### Project front matter

```yaml
title: Stoke
tagline: One line, what it is for the user.      # card + OG image
description: >-                                    # 1–3 sentences, meta description + llms.txt
  ...
date: 2026-10                                      # YYYY-MM it started; list is sorted by this
kind: macOS & Windows app · Open source            # "Open source", "app", "CLI", "game" drive the filters
featured: 3                                        # optional; the home grid shows every featured project in this order. Renumber the others.
accent: '#3ddc84'                                  # brand colour; tints the card, page and social card
cover: /projects/stoke.webp                        # 1440x900 screenshot; shown on the previous project's "Next project" card
icon: /logos/stoke.webp                           # the card shows the icon on a tile styled for the project in ProjectCard.svelte
motion: /projects/motion/stoke.mp4                 # optional 768x480 muted loop (~10–15s) with a .webp poster beside it; plays on hover, or in view on phones
github: AlexanderHeffernan/Stoke                   # matches live GitHub activity
links: { site: https://..., repo: https://... }  # add siteLabel if "Check it out" would mislead
stack: [Tauri, Rust, TypeScript]
metrics:                                           # optional, 2 or 4 items, shown on the project page only
  - { value: 124k, label: requests in 30 days }
```

Body: what it is and who it's for, the problem, what was hard, what's interesting. Short is fine for small projects.
To capture a cover: `agent-browser set viewport 1440 900 1`, open the live site, screenshot, convert to WebP.

Social cards show a picture if `src/lib/server/og/<slug>.jpg` exists (560x518 for a project, 560x315 for a post). Pick a crop that reads at small size:
`magick cover.webp -resize '560x518^' -gravity center -extent 560x518 -quality 86 src/lib/server/og/<slug>.jpg`

There is no projects index: the home page shows the featured projects and GitHub holds the rest. Write a project file when one deserves a story.

### Post front matter

```yaml
title: ...
description: ...            # the dek; also meta description and RSS
date: 2026-11-29
updated: 2026-12-01         # optional
tags: [AI, Agents]
cover: /writing/<slug>/cover.webp   # optional
coverAlt: ...
draft: true                 # optional; hidden everywhere until removed
```

Body starts at the first paragraph (no `# Title`). `##` for sections.

## Alex's voice (read before writing any words)

Source: his X/LinkedIn history in LastPeek (`lastpeek` MCP: `list_drafts`) and his feedback on drafts. When in doubt, pull a few recent posts and match them.

- Plain, specific, first person. Kiwi-casual, not corporate. Short sentences.
- Say what happened and why it mattered to a real person. Concrete numbers he's okayed.
- Assume every reader is meeting the project for the first time. Say what it is, who it's for and why he made it before anything else. Leave out details that only make sense to someone who already uses it, and explain any idea the page depends on (like home staging).
- Readers are technical. They don't know the project, but they know the field, so use the normal term (eval system, API, MCP, CLI, load test) instead of describing it in lay words.
- Every sentence has to tell the reader something about the project. Explain an idea only when the page depends on it; don't describe what a Raspberry Pi is. Leave out padding such as rejected names, abandoned versions and first attempts.
- Use his Amp threads and posts to understand a project, then write from that understanding. Don't retell what's in them: a detail from a thread only goes in if a first-time reader would care.
- Technical depth is welcome when it starts from a problem the reader can picture. Skip lists of internals, tool names and counts.
- Small edits to his own words, not rewrites. If he gave rough notes, tighten them, don't replace them.
- **Never**: hype words (game-changer, revolutionary, unleash, supercharge), "it's not X, it's Y" constructions, em dashes in headlines, emoji in UI, hashtags, sales pitches.
- Don't name teammates, customers, internal codenames, PR numbers or internal metrics unless Alex says so.
- This repo is public. Keep private details out of copy, screenshots, image metadata and commit messages.
- This site is about *his* work. Don't repeat the slogans of the tools he uses.
- No emoji.
- Don't lead with commit counts, streaks or contribution stats. They aren't what this site is about.

## Common requests

- **"I shipped X"** → update the project's file (body, `links`, cover).
- **"New project X"** → project file and cover screenshot and social card picture. Ask before making it featured.
- **"Write a post about …"** → draft in `content/writing/` with `draft: true`, show Alex the rendered page, remove `draft` when he approves. Offer to draft the X/LinkedIn post in LastPeek.
- **"New job / role"** → `profile.yaml` experience (newest first; roles newest first), `intro`, `role`, and the JSON-LD `jobTitle`/`worksFor` in `src/routes/+page.svelte`.

## Archiving a version

Before a redesign: build and run the current site, then snapshot it into `static/archive/<year>/` with scripts stripped and links rewritten under that prefix with `scripts/snapshot-site.py` (run `npm run build && PORT=4310 node build`, then pass the base URL, the year and every page path). Add a cover to `static/archive/covers/` and an entry to `content/archive.yaml`. Snapshots are `noindex`.

## Live data

Keep GitHub data public only. Ticker lines say what they count ("62-day contribution streak", not "62-day streak"). If GitHub fails, the ticker links to Alex’s profile.

## SEO

Every page uses `src/lib/Seo.svelte` (title, description, canonical, OG/Twitter, JSON-LD). OG cards are generated at build time in `src/routes/og/[...path]/+server.ts`. `sitemap.xml`, `rss.xml`, `robots.txt` and `llms.txt` are generated from `content/`, so new content is picked up automatically. Keep descriptions under ~160 characters where possible and write real `coverAlt` text.

## Checks before shipping

```sh
npm run check     # types + svelte
npm run build     # must succeed; prerenders posts, projects, OG images, feeds
```

Then look at the changed page in a browser (dev server: `amp orb services ensure`, portal "alexheffernan.dev (dev)") at desktop and 390px wide. For new content, view the OG image under `build/prerendered/og/`.

## Code conventions

- Import from `#lib/...` (SvelteKit 3), with `.ts` extensions for TypeScript modules.
- Design tokens live in `src/app.css` (`--accent`, `--display`, etc.). Reuse `.card`, `.chip`, `.button`, `.eyebrow`, `[data-reveal]`.
- Buttons and links change colour on hover. They don't glow, and their icons don't move or grow.
- Respect `prefers-reduced-motion`. No new dependencies without a reason.
- Keep pages fast: prerender anything that only changes on deploy, load live data in the browser.
- Keep Alex’s portrait clear and undistorted. Check both sunset and night in `src/lib/Harbour.svelte` when changing the hero.

## Deploy

Push to `main`. GitHub checks and builds the commit, and the Pi publishes it seconds later. Then confirm it's live:

```sh
git push origin HEAD:main && scripts/wait-live.sh   # prints "Live after 40s", or where to look if it isn't
```

- Work on `main` directly. Pull requests are only for changes Alex wants to review first.
- If the check fails, nothing goes live. Fix it and push again.
- To undo something live, `git revert` it and push.
- Never push to `live`. GitHub Actions replaces it with each build.
- When you replace an image or video, give it a new file name. Cloudflare can keep serving the old one under the same name for hours.
- `deploy/README.md` covers the Pi itself.
