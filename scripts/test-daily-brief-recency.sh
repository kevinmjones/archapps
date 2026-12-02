#!/usr/bin/env bash
set -euo pipefail
repo_dir="$(cd "$(dirname "$0")/.." && pwd)"
if node "$repo_dir/scripts/validate-daily-brief-recency.mjs" --start 2026-11-29 --end 2026-12-02 --candidates "$repo_dir/scripts/fixtures/otl-406-stale-candidates.json"; then
  echo "FAIL: OTL-406 stale candidates passed the recency gate" >&2; exit 1
fi
echo "PASS: OTL-406 stale candidates were rejected"
