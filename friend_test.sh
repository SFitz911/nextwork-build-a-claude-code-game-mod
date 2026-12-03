#!/usr/bin/env bash
# Friend test: a fresh "user" (empty HOME and empty Claude Code config) unzips the package and runs one main turn with it.
set -euo pipefail
ZIP=$(realpath "${1:-while-you-wait.zip}"); F=$(mktemp -d); mkdir -p $F/home $F/cc
python3 -c "import zipfile,sys; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])" "$ZIP" $F
export HOME=$F/home CLAUDE_CONFIG_DIR=$F/cc WYW_LOG=$F/home/wyw-open.log
${RUN_TURN:?set RUN_TURN to a command that runs one Claude Code turn; it receives the plugin dir as \$1} "$F/while-you-wait"
sleep 6; echo "--- friend's browser log"; cat $WYW_LOG
test -f $HOME/.claude/while-you-wait/index.html && test -f $HOME/.claude/while-you-wait/done.html && echo "FRIEND TEST OK ($F)"
