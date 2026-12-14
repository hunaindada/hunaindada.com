#!/usr/bin/env bash
# Bundle functions/api/e.js into a single _worker.js (needed for direct-upload deploys, which do not compile functions/).
# Usage: scripts/build-worker.sh /path/to/output/_worker.js     (needs esbuild on PATH or via npx)
set -euo pipefail
cd "$(dirname "$0")/.."
out="${1:-/tmp/hunaindada-worker/_worker.js}"
mkdir -p "$(dirname "$out")"
npx --yes esbuild scripts/worker-entry.mjs --bundle --format=esm --minify --outfile="$out"
