import puppeteer from 'puppeteer-core'
const exe = '/usr/bin/google-chrome'
const b = await puppeteer.launch({executablePath: exe, args:['--no-sandbox','--disable-gpu','--hide-scrollbars','--force-color-profile=srgb'], headless:'new'})
const url = process.argv[2]
const p = await b.newPage()
await p.setViewport({width:1440,height:900,deviceScaleFactor:1})
await p.goto(url,{waitUntil:'networkidle0'})
await new Promise(r=>setTimeout(r,3200))
await p.screenshot({path:'/tmp/hero-check.png'})
await p.setViewport({width:390,height:844,deviceScaleFactor:1})
await p.reload({waitUntil:'networkidle0'})
await new Promise(r=>setTimeout(r,3200))
await p.screenshot({path:'/tmp/hero-mob.png'})
await b.close()
