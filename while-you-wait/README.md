# while-you-wait

A Claude Code mod that gives you something to do while an agent turn runs. When a main turn starts, it opens a small word-typing
game in your browser. Each 45-second round counts the words you type, and your best round is kept in the browser. When the turn ends,
it opens the finished page, which locks the game and tells you to go back. Subagent turns are ignored.

Load it with `claude --plugin-dir ./while-you-wait`. It opens pages with macOS `open` by default; on Linux set `WYW_OPENER=xdg-open`.
