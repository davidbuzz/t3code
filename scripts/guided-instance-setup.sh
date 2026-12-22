#!/usr/bin/env bash
# Guided first-run setup for a T3 Code multi-instance (fork-only; nightly never runs this).
#
# Called unconditionally by the instance launcher (see ~/.local/bin/t3-fork) before the app
# starts. Idempotent: an instance with its own database is left alone; a brand-new one is
# seeded from the previous instance in the ~/.t3* order, per:
#
#   1. Instances are ordered: ~/.t3 first, then every ~/.t3-* sorted by version. The
#      launcher's --target is part of that order.
#   2. If the instance before the target (its "previous") already has a configured state
#      (userdata/statev2.sqlite):
#        - previous is RUNNING right now: ask (zenity) whether to re-use its exact
#          configuration -- its projects, keys and caches -- on the target. Yes clones it
#          (scripts/clone-instance-state.sh); No or Cancel just boots a fresh instance.
#        - previous is NOT running: seed the target from its on-disk config silently. The
#          clone script prunes sessions and worktrees, and the fresh boot recreates
#          server-runtime.json and the lock, so the two instances never fight over it.
#   3. No previous instance (or the first instance): boot fresh; nothing to do.
#
# Never blocks boot: the launcher calls this with `|| true`, and every failure path here
# exits 0 -- a wrong or missing setup is repaired by cloning manually afterwards.
#
# Usage: guided-instance-setup.sh --target DIR [--clone-script PATH] [--yes] [--no]
set -euo pipefail

die() { echo "guided-instance-setup: $*" >&2; exit 0; } # exit 0: never block the app boot

target=""
clone_script=""
assume=""
while [[ $# -gt 0 ]]; do
  case "$1" in
    --target) target="${2:-}"; shift 2 ;;
    --clone-script) clone_script="${2:-}"; shift 2 ;;
    --yes) assume="yes"; shift ;;
    --no) assume="no"; shift ;;
    *) die "unknown argument: $1" ;;
  esac
done
[[ -n "$target" ]] || die "--target DIR is required"
[[ -e "$target" || -d "$(dirname -- "$target")" ]] || die "target directory not usable: $target"

# Instance order: ~/.t3, then ~/.t3-* sorted by version. Same ordering as the server's
# own dev-runner state scan (apps/server/src/serverConfig.ts sibling discovery).
shopt -s nullglob
ordered=("$HOME/.t3")
for d in "$HOME"/.t3-*/; do
  d="${d%/}"
  [[ -d "$d" ]] && ordered+=("$d")
done
shopt -u nullglob
if ((${#ordered[@]} > 1)); then
  mapfile -t ordered < <(printf '%s\n' "${ordered[@]}" | sort -V)
fi

realpath_of() { realpath -m -- "$1" 2>/dev/null || printf '%s\n' "$1"; }
target_rp="$(realpath_of "$target")"

# Index of the target in the ordered list, or -1 when it is not one of them.
target_index=-1
for i in "${!ordered[@]}"; do
  [[ "$(realpath_of "${ordered[$i]}")" == "$target_rp" ]] && target_index=$i && break
done
(( target_index >= 1 )) || exit 0 # first instance, or not in the family: nothing to seed from

prev="${ordered[$((target_index - 1))]}"

# Already configured: keep its own state; re-clone manually with --force if wanted.
[[ -e "$target/userdata/statev2.sqlite" ]] && exit 0

# Nothing to re-use: the previous instance has no database of its own (it never
# ran to completion, or is itself brand new). The spec's question is "running and
# configured", so an unconfigured previous means a fresh boot here.
[[ -e "$prev/userdata/statev2.sqlite" ]] || exit 0

[[ -n "$clone_script" ]] || clone_script="$(dirname -- "${BASH_SOURCE[0]}")/clone-instance-state.sh"
[[ -x "$clone_script" ]] || die "clone script not executable: $clone_script"

ordinal() { # 0 -> first, 1 -> second, ...
  case $1 in
    0) echo "first" ;; 1) echo "second" ;; 2) echo "third" ;; 3) echo "fourth" ;;
    4) echo "fifth" ;; *) echo "$(( $1 + 1 ))th" ;;
  esac
}

# Running check: the server writes userdata/server-runtime.json while alive. A dead
# server's port may be reused, so confirm the pid still names a t3code process.
prev_running=false
runtime="$prev/userdata/server-runtime.json"
if [[ -f "$runtime" ]]; then
  if pid="$(jq -r '.pid // empty' <"$runtime" 2>/dev/null)" && [[ "$pid" =~ ^[0-9]+$ ]]; then
    if cmd="$(cat "/proc/$pid/cmdline" 2>/dev/null | tr '\0' ' ')" &&
      [[ "$cmd" == *t3code* || "$cmd" == *t3-code* || "$cmd" == *"T3 Code"* ]]; then
      prev_running=true
    fi
  fi
fi

prev_ordinal="$(ordinal $((target_index - 1)))"
target_ordinal="$(ordinal "$target_index")"
title="T3 Code instance setup"

if [[ "$assume" != "yes" && "$assume" != "no" ]]; then
  if [[ "$prev_running" == true ]]; then
    if command -v zenity >/dev/null 2>&1 && [[ -n "${DISPLAY:-}${WAYLAND_DISPLAY:-}" ]]; then
      # zenity --question prints nothing: the answer is its exit status
      # (0 = Yes, 1 = No, 5 = Cancel). Never block boot: 120s timeout, any
      # failure or non-Yes answer means a fresh instance.
      if zenity --question --title="$title" --timeout=120 \
        --text="The $prev_ordinal instance ($prev)\nis running and configured.\n\nWould you like to re-use its exact configuration on the $target_ordinal instance ($target)?"; then
        assume="yes"
      else
        assume="no"
      fi
    else
      # Headless or no zenity: an unattended launch must not hang. Default to fresh.
      assume="no"
    fi
  else
    # Previous instance is not running: seed from its on-disk config silently.
    # The clone prunes sessions/worktrees and the fresh boot recreates
    # server-runtime.json and the lock, so the two instances never fight over it.
    assume="yes"
  fi
fi

[[ "$assume" == "yes" ]] || exit 0

# Clone the previous instance's configuration into the target. clone-instance-state.sh
# refuses ~/.t3 as target and prunes sessions/worktrees; the target here always has its
# own userdata dir, so the clone lands beside any partial state the launcher made.
mkdir -p "$target"
"$clone_script" --source "$prev" --target "$target" >/dev/null 2>&1 || die "clone failed; booting fresh"