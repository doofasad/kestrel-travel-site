import puppeteer from 'puppeteer-core'
const url = process.argv[2]
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
})
const bad = []
const errors = []
const page = await browser.newPage()
page.on('requestfailed', r => bad.push(`FAILED ${r.url()} ${r.failure()?.errorText}`))
page.on('response', r => { if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`) })
page.on('pageerror', e => errors.push(String(e)))
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()) })

await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
await page.goto(url, { waitUntil: 'networkidle0' })
await new Promise(r => setTimeout(r, 600))
await page.screenshot({ path: '/tmp/live-desk-mid.png' })
await new Promise(r => setTimeout(r, 2400))
await page.screenshot({ path: '/tmp/live-desk-top.png' })
const heights = await page.evaluate(() => ({ h: document.documentElement.scrollHeight, w: document.documentElement.scrollWidth, iw: innerWidth }))
let i = 2
for (let y = 900; y < heights.h && i <= 8; y += 900, i++) {
  await page.evaluate(v => window.scrollTo(0, v), y)
  await new Promise(r => setTimeout(r, 500))
  await page.screenshot({ path: `/tmp/live-desk-${i}.png` })
}
// section presence
const sections = await page.evaluate(() => Array.from(document.querySelectorAll('section, header, footer')).map(s => s.className || s.tagName))
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 })
await page.goto(url, { waitUntil: 'networkidle0' })
await new Promise(r => setTimeout(r, 2600))
await page.screenshot({ path: '/tmp/live-mob-top.png' })
const mh = await page.evaluate(() => document.documentElement.scrollHeight)
let j = 2
for (let y = 844; y < mh && j <= 4; y += 844, j++) {
  await page.evaluate(v => window.scrollTo(0, v), y)
  await new Promise(r => setTimeout(r, 500))
  await page.screenshot({ path: `/tmp/live-mob-${j}.png` })
}
console.log(JSON.stringify({ bad, errors, heights, mh, sections }, null, 1))
await browser.close()
