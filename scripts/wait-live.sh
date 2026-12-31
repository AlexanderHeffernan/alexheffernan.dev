#!/bin/sh
# Waits until alexheffernan.dev is running a commit (default: the one checked out). Use it after a push.
sha=$(git rev-parse "${1:-HEAD}") || exit 1
start=$(date +%s)
while [ $(($(date +%s) - start)) -lt 300 ]; do
  case $(curl -s https://alexheffernan.dev/_app/version.json) in
    *"$sha"*) echo "Live after $(($(date +%s) - start))s: $(git log -1 --format='%h %s' "$sha")"; exit 0 ;;
  esac
  sleep 2
done
echo "Not live after 5 minutes. Check https://github.com/AlexanderHeffernan/alexheffernan.dev/actions, then the log on the Pi (deploy/README.md)." >&2
exit 1
