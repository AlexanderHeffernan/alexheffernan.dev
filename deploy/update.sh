#!/bin/sh
# Run every minute by alexheffernan-site-update.timer on the Pi. Publishes the live branch,
# which GitHub Actions moves to the newest commit on main that passes its checks.
# Layout in ~/alexheffernan-site: repo/ (checkout of live), live/ (what the server runs), .env (secrets).
set -eu
cd "$(dirname "$0")/../.."   # ~/alexheffernan-site
exec 9>.update.lock
flock -n 9 || exit 0

before=$(git -C repo rev-parse HEAD)
git -C repo fetch -q origin live
git -C repo reset -q --hard origin/live
after=$(git -C repo rev-parse HEAD)
[ "$before" = "$after" ] && [ -f live/build/index.js ] && exit 0

echo "Building $after"
cd repo
if ! git diff --quiet "$before" "$after" -- package-lock.json || [ ! -d node_modules ]; then
  npm ci --no-audit --no-fund
fi
npm run build
cd ..

# Swap the release in, then restart: the site is down for about a second.
rm -rf live.next && mkdir live.next
cp -a repo/build repo/package.json live.next/
ln -s ../repo/node_modules live.next/node_modules
rm -rf live.prev && { [ -d live ] && mv live live.prev || true; } && mv live.next live
systemctl --user restart alexheffernan-site.service
sleep 3
if curl -fsS -o /dev/null http://127.0.0.1:3000/; then
  echo "Published $after"
else
  echo "New release failed its health check; rolling back" >&2
  rm -rf live && mv live.prev live
  systemctl --user restart alexheffernan-site.service
  exit 1
fi
