# alexheffernan.dev

Alex Heffernan's personal site. SvelteKit (Svelte 5), adapter-node, content in plain files, no CMS.

- **Hero and footer scenes** are hand-built SVG (`src/lib/Harbour.svelte`, `Bay.svelte`, `Desk.svelte`). Clicking the sun or moon swaps day and night across the whole site.
- **Projects** live in `content/projects/`. Each has a card loop in `static/projects/motion/` and a project page with films and screenshots.
- **Writing** lives in `content/writing/`. Experience and education live in `content/profile.yaml`.
- `/3d` is a WebGL experiment of the same scenes.

To update it, open an Amp thread on this repo and ask ("add my new project", "I shipped X", "draft a post about Y"). `AGENTS.md` explains the content model, the voice rules and the checks. `deploy/README.md` explains hosting.

```sh
npm install
npm run dev      # or: amp orb services ensure
npm run check && npm run build
```

Previous versions of the site are under "Past versions" in the footer, served from `static/archive/`.
