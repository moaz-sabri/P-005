#!/bin/sh
# One command: install if needed, build, serve.
set -e
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "Install Node.js 20+ from https://nodejs.org"; exit 1; }
[ -d node_modules/esbuild ] && [ -d node_modules/rtlcss ] || npm ci
npm run dev
