# Hosting

alexheffernan.dev runs on Alex's Raspberry Pi 5 (`alexs-pi`, user `alexh`), the same way stoke.alexheffernan.dev does:
**pushing to `main` publishes the site within about two minutes.** There is no image registry or CI deploy step.

- `~/alexheffernan-site/repo` is a checkout of `main`.
- `alexheffernan-site-update.timer` runs `deploy/update.sh` every minute. When `main` moves, it runs `npm ci` (only if the lockfile changed) and `npm run build`, swaps `build/` into `~/alexheffernan-site/live`, restarts the server and checks it answers. A failed build or health check leaves the previous release running.
- `alexheffernan-site.service` runs `node build` on port 3000.
- The existing Cloudflare tunnel `alexheffernan` (`~/.cloudflared/config.yml`, system `cloudflared.service`) already sends alexheffernan.dev to `localhost:3000`, so it needs no change.
- `~/alexheffernan-site/.env` (mode 600, not committed) holds `GITHUB_TOKEN`: a classic token with `repo` and `read:user` scopes. It raises the GitHub API limits and lets private repos count toward the "This week" languages in the hero. Without it the site still works from public data.

## Install (once)

```sh
mkdir -p ~/alexheffernan-site && cd ~/alexheffernan-site
git clone <repo-url> repo
mkdir -p ~/.config/systemd/user
ln -sf ~/alexheffernan-site/repo/deploy/alexheffernan-site.service ~/.config/systemd/user/
ln -sf ~/alexheffernan-site/repo/deploy/alexheffernan-site-update.service ~/.config/systemd/user/
ln -sf ~/alexheffernan-site/repo/deploy/alexheffernan-site-update.timer ~/.config/systemd/user/
systemctl --user daemon-reload
repo/deploy/update.sh                       # first build; the server fails its check until port 3000 is free
# Cut over from the old Nuxt container (its data stays in ~/personal-website/data):
(cd ~/personal-website && docker compose down)
systemctl --user enable --now alexheffernan-site.service alexheffernan-site-update.timer
```

## Operate

```sh
journalctl --user -u alexheffernan-site-update.service -n 50   # deploy log
journalctl --user -u alexheffernan-site.service -n 50          # server log
systemctl --user restart alexheffernan-site.service
```

Roll back: `cd ~/alexheffernan-site && rm -rf live && mv live.prev live && systemctl --user restart alexheffernan-site.service`.
Roll back to the old site entirely: `systemctl --user disable --now alexheffernan-site.service alexheffernan-site-update.timer && (cd ~/personal-website && docker compose up -d)`.
