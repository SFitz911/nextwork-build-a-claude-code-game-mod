// Browser test for both rendered pages: counting words, the error state, the best round surviving a browser restart,
// and the finished page. Usage: node tests/game.test.mjs <dir with index.html and done.html>  (playwright-core + Chrome)
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const dir = path.resolve(process.argv[2])
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'wyw-'))
const launch = () => chromium.launchPersistentContext(profile, {
  executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'], headless: true })
let failures = 0
const check = (ok, what) => { console.log(ok ? 'ok  ' : 'FAIL', what); if (!ok) failures++ }

let browser = await launch()
let page = await browser.newPage()
await page.goto(`file://${dir}/index.html`)
check(await page.textContent('#turn') === 'Agent turn running', 'running page says the turn is running')
for (let i = 0; i < 3; i++) await page.type('#entry', await page.textContent('#word'))
check(await page.textContent('#count') === '3', 'three typed words count 3')
check(await page.textContent('#record') === '3', 'and set the best round to 3')
await page.type('#entry', 'qx')
check(await page.getAttribute('#entry', 'aria-invalid') === 'true', 'a wrong letter marks the field invalid')
await page.fill('#entry', '')
await page.type('#entry', (await page.textContent('#word')).slice(0, 2))
check(await page.getAttribute('#entry', 'aria-invalid') === null, 'deleting back to a correct prefix clears it')
await page.goto('about:blank')
await new Promise(r => setTimeout(r, 2000))     // give Chrome time to flush localStorage to the profile
await browser.close()

browser = await launch()
page = await browser.newPage()
await page.goto(`file://${dir}/done.html`)
check(await page.textContent('#record') === '3', 'best round is still 3 after closing and reopening the browser')
check(await page.textContent('#turn') === 'Agent turn finished', 'done page says the turn finished')
check(await page.isVisible('#finished') && await page.isDisabled('#entry'), 'done page shows the banner and locks the input')
await browser.close()
console.log(failures ? `GAME FAILED (${failures})` : 'GAME OK')
process.exit(failures ? 1 : 0)
