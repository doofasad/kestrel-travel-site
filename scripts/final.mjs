import puppeteer from 'puppeteer-core'
const url = process.argv[2]
const browser = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-gpu','--hide-scrollbars']})
const bad=[], errors=[]
const page = await browser.newPage()
page.on('requestfailed', r=>bad.push(`FAILED ${r.url()}`))
page.on('response', r=>{ if(r.status()>=400) bad.push(`${r.status()} ${r.url()}`) })
page.on('pageerror', e=>errors.push(String(e)))
page.on('console', m=>{ if(m.type()==='error') errors.push('console: '+m.text()) })

await page.setViewport({width:1440,height:900})
await page.goto(url,{waitUntil:'networkidle0'})
await new Promise(r=>setTimeout(r,2800))
await page.screenshot({path:'/tmp/final-desk.png'})
// keyboard: focus ring on first nav link
const focusInfo = await page.evaluate(() => {
  const a = document.querySelector('nav a')
  a.focus()
  const cs = getComputedStyle(a)
  return { tag: a.tagName, text: a.textContent.trim().slice(0,20), outline: cs.outlineColor + ' ' + cs.outlineWidth + ' ' + cs.outlineStyle }
})
await page.screenshot({path:'/tmp/final-desk-focus.png'})
// accordion: click second item header
const acc = await page.evaluate(() => {
  const btns = Array.from(document.querySelectorAll('[aria-expanded]'))
  const before = btns.map(b=>b.getAttribute('aria-expanded'))
  btns[1]?.click()
  return { count: btns.length, before }
})
await new Promise(r=>setTimeout(r,500))
const accAfter = await page.evaluate(()=>Array.from(document.querySelectorAll('[aria-expanded]')).map(b=>b.getAttribute('aria-expanded')))
// mobile
await page.setViewport({width:390,height:844})
await page.goto(url,{waitUntil:'networkidle0'})
await new Promise(r=>setTimeout(r,2800))
await page.screenshot({path:'/tmp/final-mob.png'})
const burger = await page.evaluate(()=>{ const b=document.querySelector('[aria-label*="enu" i]')||document.querySelector('.nav-burger'); if(!b) return null; b.click(); return true })
await new Promise(r=>setTimeout(r,600))
await page.screenshot({path:'/tmp/final-mob-menu.png'})
const menuOpen = await page.evaluate(()=>{ const el=document.querySelector('.nav-mobile'); return el? getComputedStyle(el).display + ' ' + el.getBoundingClientRect().height : 'no .nav-mobile' })
const overflow = await page.evaluate(()=>({scrollW:document.documentElement.scrollWidth, inner:innerWidth}))
console.log(JSON.stringify({bad,errors,focusInfo,acc,accAfter,burger,menuOpen,overflow},null,1))
await browser.close()
