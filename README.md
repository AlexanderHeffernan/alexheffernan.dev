# alexheffernan.dev

My personal site: what I've built, where I've worked and what I've written. It lives at [alexheffernan.dev](https://alexheffernan.dev).

![The home page, with a cable car climbing above Wellington Harbour at sunset](.github/home.webp)

I wanted it to feel like Wellington, so the home page opens on the harbour from the top of the cable car. It follows the time of day here, and clicking the sun or moon switches the whole site between day and night.

## How it works

- **SvelteKit 3, Svelte 5 and TypeScript**, with few other dependencies.
- **The scenes are hand-built SVG and CSS.** [`Harbour.svelte`](src/lib/Harbour.svelte) is a good place to start.
- **There's no database or CMS.** Projects and posts are Markdown files in [`content/`](content), and my experience and education are in [`profile.yaml`](content/profile.yaml).
- **Project pages, posts, social cards and feeds are built ahead of time.** The GitHub activity on the home page is live.
- **Older versions of the site** are kept as static snapshots in [`static/archive/`](static/archive), linked from the footer.
- **It runs on a Raspberry Pi at home.** GitHub Actions checks and builds every push, and the Pi publishes the result seconds later. See [`deploy/`](deploy).

I build and update it with [Amp](https://ampcode.com). [`AGENTS.md`](AGENTS.md) is the guide its agents follow, including how I like things written.

## Run it

You'll need Node 22.12 or newer.

```sh
npm install
npm run dev
```

`npm run check` checks the types, and `npm run build` makes the production build.
