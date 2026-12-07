#!/usr/bin/env bash
# Builds the single-file app (index.html) from src/. No dependencies.
set -euo pipefail
cd "$(dirname "$0")/src"
cat body-head.html cockpit.css theme.css body-views.html cockpit-pages.html body-tail.html data.js cockpit.js app.js tail.html > ../index.html
echo "built $(wc -c < ../index.html) bytes -> insightsiq/index.html"
