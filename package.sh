#!/usr/bin/env bash
# Secret mission: package the mod as a shareable zip, after validating it.
set -euo pipefail
cd "$(dirname "$0")"
${CLAUDE:-claude} plugin validate ./while-you-wait | tail -1
rm -f while-you-wait.zip && python3 -c "import shutil; shutil.make_archive('while-you-wait', 'zip', '.', 'while-you-wait')"
python3 -c "import zipfile; [print(' ', n) for n in zipfile.ZipFile('while-you-wait.zip').namelist()]"
