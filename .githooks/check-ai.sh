#!/usr/bin/env bash
# Scans commit messages or files for blocked attribution patterns.
# The patterns live in .githooks/ai-patterns.txt (one extended regex per line).
#
# Usage:
#   check-ai.sh --message <file>   scan a commit message (lines starting with # are ignored)
#   check-ai.sh --staged           scan lines added in staged files
#   check-ai.sh --range <a>..<b>   scan the messages of the commits in a range
#   check-ai.sh --tree             scan every tracked file
#
# Exit codes: 0 = clean, 1 = a pattern was found, 2 = usage or setup error.

set -u

# Byte-by-byte matching so the emoji pattern works the same on every machine.
export LC_ALL=C

ROOT=$(git rev-parse --show-toplevel) || exit 2
PATTERN_FILE="$ROOT/.githooks/ai-patterns.txt"
SKIP_PATH=".githooks/ai-patterns.txt"

if [ ! -f "$PATTERN_FILE" ]; then
  echo "check-ai: pattern file not found: $PATTERN_FILE" >&2
  exit 2
fi

# Clean copy of the patterns: no Windows line endings and no blank lines
# (a blank pattern would match every line).
PATTERNS=$(mktemp)
trap 'rm -f "$PATTERNS"' EXIT
tr -d '\r' < "$PATTERN_FILE" | grep -v '^[[:space:]]*$' > "$PATTERNS"

found=0

# Prints the matches for one source and remembers that something was found.
report() {
  echo "check-ai: blocked pattern found in $1:" >&2
  echo "$2" | sed 's/^/    /' >&2
  found=1
}

mode="${1:-}"

case "$mode" in
  --message)
    msg_file="${2:-}"
    if [ -z "$msg_file" ] || [ ! -f "$msg_file" ]; then
      echo "check-ai: --message needs an existing file" >&2
      exit 2
    fi
    matches=$(grep -v '^#' "$msg_file" | grep -iE -f "$PATTERNS")
    if [ -n "$matches" ]; then
      report "the commit message" "$matches"
    fi
    ;;

  --staged)
    cd "$ROOT" || exit 2
    while IFS= read -r file; do
      if [ "$file" = "$SKIP_PATH" ]; then
        continue
      fi
      # Only look at added lines ("+..."), not the "+++ b/file" header.
      matches=$(git diff --cached -U0 --no-color -- "$file" \
        | grep '^+' | grep -v '^+++' | cut -c2- \
        | grep -iE -f "$PATTERNS")
      if [ -n "$matches" ]; then
        report "staged file $file" "$matches"
      fi
    done < <(git diff --cached --name-only --diff-filter=ACMR)
    ;;

  --range)
    range="${2:-}"
    if [ -z "$range" ]; then
      echo "check-ai: --range needs <a>..<b>" >&2
      exit 2
    fi
    commits=$(git rev-list "$range") || exit 2
    for commit in $commits; do
      matches=$(git log -1 --format=%B "$commit" | grep -iE -f "$PATTERNS")
      if [ -n "$matches" ]; then
        report "the message of commit $(git rev-parse --short "$commit")" "$matches"
      fi
    done
    ;;

  --tree)
    cd "$ROOT" || exit 2
    while IFS= read -r file; do
      if [ "$file" = "$SKIP_PATH" ] || [ ! -f "$file" ]; then
        continue
      fi
      # -I skips binary files such as images.
      matches=$(grep -inIE -f "$PATTERNS" -- "$file")
      if [ -n "$matches" ]; then
        report "tracked file $file" "$matches"
      fi
    done < <(git ls-files)
    ;;

  *)
    echo "Usage: check-ai.sh --message <file> | --staged | --range <a>..<b> | --tree" >&2
    exit 2
    ;;
esac

if [ "$found" -eq 1 ]; then
  echo "check-ai: remove the lines above and try again." >&2
  exit 1
fi

exit 0
