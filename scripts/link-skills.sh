#!/usr/bin/env bash
set -euo pipefail

# Development only. For user installs, follow the README.
#
# Links all skills in the repository into the local skill directories used by
# each agent harness:
#   - ~/.claude/skills: Claude Code
#   - ~/.agents/skills: Codex and other Agent Skills-compatible harnesses
# Each entry is a symlink into this repo, so a `git pull` is all that's needed
# to keep installed skills up to date.

REPO="$(cd "$(dirname "$0")/.." && pwd -P)"
DESTS=("$HOME/.claude/skills" "$HOME/.agents/skills")

# Collect the source and name of each skill once for both destinations.
names=()
srcs=()
exec {discover_fd}< <(find "$REPO/skills/engineering" "$REPO/skills/productivity" -name SKILL.md -not -path '*/node_modules/*' -print0)
discover_pid=$!
while IFS= read -r -d '' skill_md; do
  src="${skill_md%/*}"
  names+=("${src##*/}")
  srcs+=("$src")
done <&"$discover_fd"
exec {discover_fd}<&-
if ! wait "$discover_pid"; then
  printf 'error: skill discovery failed under %s/skills\n' "$REPO" >&2
  exit 1
fi
if ((${#names[@]} == 0)); then
  printf 'error: no SKILL.md files found under %s/skills\n' "$REPO" >&2
  exit 1
fi

conflict() {
  printf 'error: %s: %s\nMove the conflicting path aside or choose a different HOME, then re-run.\n' "$1" "$2" >&2
  exit 1
}

matching_link() {
  [[ -L "$1" && "$(realpath -e -- "$1" 2>/dev/null)" == "$2" ]]
}

# Preflight both destinations before creating anything.
resolved_dests=()
for dest in "${DESTS[@]}"; do
  resolved="$(realpath -m -- "$dest")" || conflict "$dest" "cannot resolve destination"
  case "$resolved" in
    "$REPO"|"$REPO"/*) conflict "$dest" "destination resolves into this repo ($resolved)" ;;
  esac

  # The nearest existing ancestor must support mkdir, including when the
  # destination itself already exists. A dangling symlink is not a directory.
  ancestor="$dest"
  while [[ ! -e "$ancestor" && ! -L "$ancestor" ]]; do
    ancestor="$(dirname -- "$ancestor")"
  done
  if [[ ! -d "$ancestor" || ! -w "$ancestor" || ! -x "$ancestor" ]]; then
    conflict "$ancestor" "not a usable directory for $dest"
  fi

  for i in "${!names[@]}"; do
    target="$dest/${names[$i]}"
    if [[ -e "$target" || -L "$target" ]]; then
      matching_link "$target" "${srcs[$i]}" || conflict "$target" "skill entry already exists"
    fi
  done
  resolved_dests+=("$resolved")
done

for dest in "${resolved_dests[@]}"; do
  mkdir -p -- "$dest"
  for i in "${!names[@]}"; do
    name="${names[$i]}"
    src="${srcs[$i]}"
    target="$dest/$name"
    if ! matching_link "$target" "$src"; then
      ln -sT -- "$src" "$target" || conflict "$target" "could not create skill link"
      printf 'linked %s -> %s (%s)\n' "$name" "$src" "$dest"
    fi
  done
done
