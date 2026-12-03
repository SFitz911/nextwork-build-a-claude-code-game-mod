// Turn hooks for while-you-wait. When a main agent turn starts, write the game page with the "running" state and open it.
// When the turn ends, write and open the "done" version. Subagent turns are ignored.
// It uses only what the Mods API hands in ($.env, $.fs, $.process, $.ui, $.plugin), with no Node imports.
// The page opener defaults to macOS `open`; set WYW_OPENER for anything else (xdg-open, or a logger on a headless box).

const PAGES = { running: 'index.html', done: 'done.html' }

async function showPage($, state) {
  const home = await $.env.get('HOME')
  if (!home) throw new Error('no HOME, so nowhere to write the page')
  const page = `${home}/.claude/while-you-wait/${PAGES[state]}`
  const html = (await $.fs.read(`${$.plugin.root}/game/index.html`)).replace('__TURN_STATE__', state)
  await $.fs.write(page, html)
  const opener = (await $.env.get('WYW_OPENER')) || 'open'
  const result = await $.process.run([opener, page])
  if (result.exitCode !== 0) throw new Error(`${opener} failed: ${result.stderr.trim() || 'exit ' + result.exitCode}`)
}

async function guarded($, event, state) {
  if (event.agentId !== undefined) return          // a subagent's turn: leave the page alone
  // A broken opener must never block the agent, so report it and carry on.
  await showPage($, state).catch(err => $.ui.toast(`while-you-wait: ${err.message ?? err}`))
}

async function turnStarted($, e, next) {
  await guarded($, e, 'running')
  return next(e)
}

async function turnFinished($, e, next) {
  await guarded($, e, 'done')
  return next(e)
}

export function register(on) {
  on('turn.start', turnStarted)
  on('turn.complete', turnFinished)
}
