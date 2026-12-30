#!/bin/bash
# Double-click to look at the site on this Mac. Keep the small window open while you look.
cd "$(dirname "$0")" || exit 1
command -v node >/dev/null || export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
(sleep 1; open "http://127.0.0.1:4183") &
PORT=4183 node tools/serve.mjs
