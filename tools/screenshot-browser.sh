#!/usr/bin/env bash
# Stand-in for Safari on a headless Linux box: log which page the mod opened and screenshot it with headless Chrome.
LOG=${WYW_LOG:-$HOME/wyw-open.log}; echo "$(date '+%H:%M:%S') opened $1" >> "$LOG"
name=$(basename "$1" .html)
google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --window-size=900,700 --screenshot="$(dirname "$LOG")/shot-$name.png" "file://$1" >/dev/null 2>&1 &
exit 0
