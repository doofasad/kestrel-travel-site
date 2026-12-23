import puppeteer from 'puppeteer-core'
const url = process.argv[2] || 'http://localhost:4173/'
const out = process.argv[3] || '/tmp/s'
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-prefers-reduced-motion'],
})
const shots = [
  ['desk-top', 1440, 900, 0],
  ['desk-2', 1440, 900, 900],
  ['desk-3', 1440, 900, 1800],
  ['desk-4', 1440, 900, 2700],
  ['desk-5', 1440, 900, 3600],
  ['desk-6', 1440, 900, 4500],
  ['desk-7', 1440, 900, 5400],
  ['desk-8', 1440, 900, 6300],
  ['desk-9', 1440, 900, 7200],
  ['mob-top', 390, 844, 0],
  ['mob-2', 390, 844, 844],
  ['mob-3', 390, 844, 1688],
  ['mob-4', 390, 844, 2532],
]
for (const [name, w, h, y] of shots) {
  const page = await browser.newPage()
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 })
  await page.goto(url, { waitUntil: 'networkidle0' })
  await page.evaluate((yy) => window.scrollTo(0, yy), y)
  await new Promise((r) => setTimeout(r, 600))
  await page.screenshot({ path: `${out}-${name}.png` })
  await page.close()
}
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900 })
await page.goto(url, { waitUntil: 'networkidle0' })
const height = await page.evaluate(() => document.body.scrollHeight)
console.log('page height', height)
await browser.close()
