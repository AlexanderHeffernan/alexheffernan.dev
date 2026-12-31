# Hosting

alexheffernan.dev runs on a Raspberry Pi 5 at home, behind a Cloudflare tunnel. **A push to `main` goes live once its GitHub check passes.**

- `.github/workflows/check.yml` checks and builds every push. When `main` passes, it moves the `live` branch to that commit.
- `~/alexheffernan-site/repo` on the Pi is a checkout of `live`. The Pi fetches it, so GitHub never needs access to the home network.
- `alexheffernan-site-update.timer` runs `deploy/update.sh` every minute. When `live` moves, it runs `npm ci` (only if the lockfile changed) and `npm run build`, swaps `build/` into `~/alexheffernan-site/live`, restarts the server and checks it answers. A failed build or health check leaves the previous release running.
- `alexheffernan-site.service` runs `node build` on port 3000.
- The Cloudflare tunnel sends alexheffernan.dev to `localhost:3000`.
- `~/alexheffernan-site/.env` (mode 600, not committed) holds `GITHUB_TOKEN`: a classic token with `repo` and `read:user` scopes. It raises the GitHub API limits and lets private repos count toward the "This week" languages in the hero. Without it the site still works from public data.

## Install (once)

```sh
mkdir -p ~/alexheffernan-site && cd ~/alexheffernan-site
git clone -b live https://github.com/AlexanderHeffernan/alexheffernan.dev.git repo
mkdir -p ~/.config/systemd/user
ln -sf ~/alexheffernan-site/repo/deploy/alexheffernan-site.service ~/.config/systemd/user/
ln -sf ~/alexheffernan-site/repo/deploy/alexheffernan-site-update.service ~/.config/systemd/user/
ln -sf ~/alexheffernan-site/repo/deploy/alexheffernan-site-update.timer ~/.config/systemd/user/
systemctl --user daemon-reload
repo/deploy/update.sh                       # first build, a few minutes; the old site keeps running
# Cut over from the old Nuxt container (its data stays in ~/personal-website/data):
(cd ~/personal-website && docker compose down)
systemctl --user reset-failed alexheffernan-site.service   # it was waiting for port 3000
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
