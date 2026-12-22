#!/usr/bin/env bash
# Clone an existing T3 Code setup into a fresh instance state dir.
#
# Part of the personal multi-instance workflow: every parallel instance gets
# its own state dir (T3CODE_HOME), and this script seeds a new one from an
# existing setup — the default ~/.t3 or a sibling ~/.t3-* clone — BEFORE the
# new instance's server starts and locks its database.
#
# What gets copied:
#   - userdata/statev2.sqlite via apps/server/scripts/migrate-dev-db.ts: a
#     pruned slice (recent projects/threads), migrations brought current,
#     VACUUMed into the target. The source database is only read.
#   - Config: settings.json, client-settings.json (contains
#     onboardingCompletedAt, so the clone skips onboarding),
#     keybindings.json(+migrations), model-manifest.json, themes/, clerk/
#     (session tokens), attachments/ (thread attachments live under the
#     state dir), and secrets/provider-env-*.bin (provider API keys).
#   - caches/: provider auth and registries (codex/claude/opencode/...),
#     a few hundred KB, so the clone does not re-authenticate every provider.
#
# What does NOT get copied (per-instance identity and runtime state; these
# must stay unique per instance):
#   - anonymous-id, environment-id (instance identity; collisions break
#     peer links and telemetry),
#   - server-owner.sqlite, server-runtime.json, logs/, opencode-servers/,
#     provider-processes/, server-browser/, dev-runner files (runtime state),
#   - desktop-settings.json (window placement is per screen),
#   - secrets signing keys, cloud-link/peer-link key pairs (instance secrets),
#   - providers/ (large, re-downloadable provider caches), usage-*/
#     shell-environment-cache.json (regenerable caches).
#
# There is no state sync between instances: after cloning, each instance
# drifts independently. A chat started in one instance is not visible in
# another (PeerLinks can relay a thread read-only or hand it off, but does
# not merge state). The interactive picker surfaces this warning.
#
# Usage:
#   clone-instance-state.sh --target DIR [options]
#
#   --target DIR              Base dir to seed (e.g. ~/.t3-fork). Required.
#   --source DIR              Base dir to clone from. Omit for an interactive
#                             zenity picker listing every discovered setup.
#   --projects N              Projects to keep in the pruned copy (default 5).
#   --threads-per-project N   Recent stopped threads per project (default 10).
#   --list                    Print discovered setups and exit; changes nothing.
#   --force                   Replace an existing non-empty target database.
#   -h, --help                Show this help.
#
# Exit status: 0 on success, on "start fresh", and on picker cancel (the
# caller — the launcher — treats all of these as "boot the instance anyway").
# Non-zero only on real errors (bad args, missing node:sqlite, clone failure).

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

TARGET=""
SOURCE=""
PROJECTS=5
THREADS_PER_PROJECT=10
LIST_ONLY=0
FORCE=0

die() {
  echo "clone-instance-state: $*" >&2
  exit 1
}

note() {
  echo "clone-instance-state: $*"
}

usage() {
  sed -n '2,/^set -euo/p' "${BASH_SOURCE[0]}" | sed '$d' | sed 's/^# \{0,1\}//'
}

while [ $# -gt 0 ]; do
  case "$1" in
    --target)
      TARGET="${2:?--target needs a directory}"
      shift 2
      ;;
    --source)
      SOURCE="${2:?--source needs a directory}"
      shift 2
      ;;
    --projects)
      PROJECTS="${2:?--projects needs a number}"
      shift 2
      ;;
    --threads-per-project)
      THREADS_PER_PROJECT="${2:?--threads-per-project needs a number}"
      shift 2
      ;;
    --list)
      LIST_ONLY=1
      shift
      ;;
    --force)
      FORCE=1
      shift
      ;;
    -h | --help)
      usage
      exit 0
      ;;
    *)
      die "unknown argument: $1 (see --help)"
      ;;
  esac
done

[ -n "$TARGET" ] || die "--target DIR is required (see --help)"

# Discover every existing setup: the default ~/.t3 plus sibling ~/.t3-* dirs
# that hold a database. The target itself is excluded.
SOURCES=()
discover_sources() {
  local d
  for d in "$HOME/.t3" "$HOME"/.t3-*; do
    [ -d "$d" ] || continue
    [ -f "$d/userdata/statev2.sqlite" ] || continue
    if [ -n "$TARGET" ] && [ "$(readlink -f "$d")" = "$(readlink -f "$TARGET")" ]; then
      continue
    fi
    SOURCES+=("$d")
  done
}

source_label() {
  local base
  base="$(basename "$1")"
  if [ "$base" = ".t3" ]; then
    echo "T3 Code (default)"
  else
    echo "$base"
  fi
}

discover_sources

if [ "$LIST_ONLY" -eq 1 ]; then
  if [ "${#SOURCES[@]}" -eq 0 ]; then
    note "no existing setups found under \$HOME"
    exit 0
  fi
  for d in "${SOURCES[@]}"; do
    printf '%s\t%s\t%s\t%s\n' \
      "$(source_label "$d")" \
      "$d" \
      "$(du -h "$d/userdata/statev2.sqlite" | cut -f1)" \
      "$(date -r "$d/userdata/statev2.sqlite" '+%Y-%m-%d %H:%M')"
  done
  exit 0
fi

# Pick a source interactively when none was given. Cancel and "start fresh"
# both mean "no clone"; the launcher boots the instance either way.
if [ -z "$SOURCE" ]; then
  if [ "${#SOURCES[@]}" -eq 0 ]; then
    note "no existing setups found; starting fresh"
    exit 0
  fi
  command -v zenity >/dev/null 2>&1 ||
    die "zenity not found; pass --source DIR to clone non-interactively"
  rows=("start-fresh" "Start fresh (empty instance)" "-" "-")
  for d in "${SOURCES[@]}"; do
    rows+=(
      "$d"
      "$(source_label "$d")"
      "$(du -h "$d/userdata/statev2.sqlite" | cut -f1)"
      "$(date -r "$d/userdata/statev2.sqlite" '+%Y-%m-%d %H:%M')"
    )
  done
  selection=$(
    zenity --list \
      --title="Clone an existing T3 Code setup?" \
      --width=760 --height=440 \
      --text="Each instance keeps 100% independent state: projects, providers, and chats do NOT sync between instances. A chat started here will not appear in another instance, and vice versa.\n\nClone a setup below, or start fresh. (You can re-run this script later to clone again.)" \
      --column="id" --column="Setup" --column="Database" --column="Last modified" \
      "${rows[@]}"
  ) || selection=""
  case "$selection" in
    "" | "start-fresh")
      note "no clone selected; starting fresh"
      exit 0
      ;;
    *)
      SOURCE="$selection"
      ;;
  esac
fi

[ -f "$SOURCE/userdata/statev2.sqlite" ] ||
  die "source has no database: $SOURCE/userdata/statev2.sqlite"
[ "$(readlink -f "$TARGET")" = "$(readlink -f "$HOME/.t3")" ] &&
  die "refusing to clone into the shared ~/.t3; pick an isolated target"

if [ -s "$TARGET/userdata/statev2.sqlite" ] && [ "$FORCE" -ne 1 ]; then
  die "target already has a database ($TARGET/userdata/statev2.sqlite); pass --force to replace it"
fi

# migrate-dev-db needs node:sqlite (Node 22+). The t3-fork launcher puts the
# nvm node on PATH; a bare system node may be too old.
if ! node -e "require('node:sqlite')" >/dev/null 2>&1; then
  die "node on PATH cannot load node:sqlite (need Node 22+; the t3-fork launcher sets this up)"
fi

# 1) Database: pruned, migrated copy. migrate-dev-db reads the source only,
#    refuses a running destination server, and holds its own seed lock.
note "cloning database $SOURCE/userdata/statev2.sqlite -> $TARGET/userdata/statev2.sqlite"
(
  cd "$REPO_ROOT"
  node apps/server/scripts/migrate-dev-db.ts \
    --base-dir "$TARGET" \
    --source "$SOURCE/userdata/statev2.sqlite" \
    --projects "$PROJECTS" \
    --threads-per-project "$THREADS_PER_PROJECT"
)

# 2) Config, auth, and attachments. Everything is optional; missing files in
#    the source simply mean the clone defaults for them.
DEST_UD="$TARGET/userdata"
mkdir -p "$DEST_UD/secrets"

for f in \
  settings.json \
  client-settings.json \
  keybindings.json \
  keybindings-migrations \
  model-manifest.json
do
  if [ -e "$SOURCE/userdata/$f" ]; then
    cp -a "$SOURCE/userdata/$f" "$DEST_UD/$f"
  fi
done

for d in themes clerk attachments; do
  if [ -d "$SOURCE/userdata/$d" ]; then
    cp -a "$SOURCE/userdata/$d" "$DEST_UD/"
  fi
done

# Provider API keys only. Never copy signing keys, cloud-link, or peer-link
# secrets: those are per-instance identity material.
for k in "$SOURCE"/userdata/secrets/provider-env-*.bin; do
  if [ -e "$k" ]; then
    cp -a "$k" "$DEST_UD/secrets/"
  fi
done

# caches/ holds provider auth + registries (small). Merge over whatever the
# target already has.
if [ -d "$SOURCE/caches" ]; then
  mkdir -p "$TARGET/caches"
  cp -a "$SOURCE/caches/." "$TARGET/caches/"
fi

note "cloned from $SOURCE"
note "this instance is now fully independent: projects, providers, and chats"
note "do not sync with $SOURCE — each instance drifts on its own from here"