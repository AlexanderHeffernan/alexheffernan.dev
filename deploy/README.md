# Hosting

alexheffernan.dev runs on a Raspberry Pi 5 at home, behind a Cloudflare tunnel. **A push to `main` goes live once its GitHub check passes.**

- `.github/workflows/check.yml` checks and builds every push. When `main` passes, it puts the finished build on the `live` branch, which holds only the latest one.
- `~/alexheffernan-site/repo` on the Pi is a checkout of `live`. The Pi fetches it, so GitHub never needs access to the home network.
- `alexheffernan-site-update.service` runs `deploy/update.sh` every five seconds. When `live` moves, it downloads the files that changed, swaps them into `~/alexheffernan-site/live`, restarts the server and checks it answers. If it doesn't, the previous release comes back. The Pi never builds anything.
- `alexheffernan-site.service` runs `node build` on port 3000.
- The Cloudflare tunnel sends alexheffernan.dev to `localhost:3000`.
- `~/alexheffernan-site/.env` (mode 600, not committed) holds `GITHUB_TOKEN`: a classic token with `repo` and `read:user` scopes. It raises the GitHub API limits and lets private repos count toward the "This week" languages in the hero. Without it the site still works from public data.

## Install (once)

```sh
mkdir -p ~/alexheffernan-site && cd ~/alexheffernan-site
git clone --depth 1 -b live https://github.com/AlexanderHeffernan/alexheffernan.dev.git repo
mkdir -p ~/.config/systemd/user
ln -sf ~/alexheffernan-site/repo/deploy/alexheffernan-site.service ~/.config/systemd/user/
ln -sf ~/alexheffernan-site/repo/deploy/alexheffernan-site-update.service ~/.config/systemd/user/
systemctl --user daemon-reload
loginctl enable-linger                      # keep running after logout and reboot
systemctl --user enable alexheffernan-site.service
systemctl --user enable --now alexheffernan-site-update.service   # publishes, then starts the site
```

## Operate

```sh
journalctl --user -u alexheffernan-site-update.service -n 50   # deploy log
journalctl --user -u alexheffernan-site.service -n 50          # server log
systemctl --user restart alexheffernan-site.service
```

To undo a change, revert it on `main` and push. If the site itself is down, bring back the previous release:

```sh
systemctl --user stop alexheffernan-site-update.service
cd ~/alexheffernan-site && rm -rf live && mv live.prev live && systemctl --user restart alexheffernan-site.service
```

Start the update service again once `main` is fixed.
