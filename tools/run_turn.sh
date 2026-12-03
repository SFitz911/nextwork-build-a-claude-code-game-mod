#!/usr/bin/env bash
# One headless main turn with the plugin loaded, on a local model (Claude Code pointed at Ollama).
WYW_OPENER=${WYW_OPENER:-$(dirname "$0")/screenshot-browser.sh} timeout 900 /workspace/nextwork-portfolio/tools-bin/cc-run.py --tools "" --max-turns 1 \
  --extra="--plugin-dir $1" --title "Friend test turn" --out "$HOME/session.md" "In one sentence, why do short breaks help when you are waiting on a long task?"
