import puppeteer from 'puppeteer-core'
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-gpu']})
const p = await b.newPage()
p.on('pageerror', e => console.log('PAGEERROR', e.stack?.slice(0,1200)))
p.on('console', m => { if(m.type()==='error') console.log('CONSOLE', m.text().slice(0,600)) })
await p.setViewport({width:1440,height:900})
await p.goto('http://localhost:5199/',{waitUntil:'networkidle0'})
await new Promise(r=>setTimeout(r,2500))
await b.close()
