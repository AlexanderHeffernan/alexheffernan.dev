#!/bin/sh
# Run every few seconds on the Pi by alexheffernan-site-update.service. Publishes the live branch,
# which holds the newest build that passed its checks on GitHub.
# Layout in ~/alexheffernan-site: repo/ (checkout of live), live/ (what the server runs), .env (secrets).
set -eu
cd "$(dirname "$0")/../.."   # ~/alexheffernan-site
exec 9>.update.lock
flock -n 9 || exit 0

git -C repo fetch -q --depth 1 origin live 9>&-   # git's background clean-up must not hold the lock
new=$(git -C repo rev-parse FETCH_HEAD)
[ "$new" = "$(cat .published 2>/dev/null)" ] && exit 0
git -C repo reset -q --hard "$new"
git -C repo clean -fdxq

# Hard links make the copy instant. Git replaces files instead of editing them, so live/ never changes.
rm -rf live.next && mkdir live.next
cp -al repo/build repo/package.json live.next/

# Swap the release in, then restart: the site is down for about a second.
rm -rf live.prev && { [ -d live ] && mv live live.prev || true; } && mv live.next live
systemctl --user restart alexheffernan-site.service
for _ in 1 2 3 4 5 6 7 8 9 10; do
  sleep 1
  if curl -fsS -o /dev/null http://127.0.0.1:3000/ 2>/dev/null; then
    echo "$new" > .published
    echo "Published: $(git -C repo log -1 --format=%s)"
    exit 0
  fi
done

echo "New release failed its health check; rolling back" >&2
echo "$new" > .published   # don't retry it; the next push gets a fresh try
rm -rf live && mv live.prev live
systemctl --user restart alexheffernan-site.service
exit 1
