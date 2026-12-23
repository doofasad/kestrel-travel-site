import puppeteer from 'puppeteer-core'
const url=process.argv[2]
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-gpu','--hide-scrollbars']})
const p=await b.newPage()
await p.setViewport({width:1440,height:900})
await p.goto(url,{waitUntil:'networkidle0'})
await new Promise(r=>setTimeout(r,2600))
for (const [name,y] of [['mid-a',1900],['mid-b',4600],['mid-c',5600]]) {
  await p.evaluate(v=>window.scrollTo(0,v), y)
  await new Promise(r=>setTimeout(r,900))
  await p.screenshot({path:`/tmp/live-${name}.png`})
}
// reduced motion check
await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}])
await p.evaluate(()=>window.scrollTo(0,0))
await p.reload({waitUntil:'networkidle0'})
await new Promise(r=>setTimeout(r,900))
await p.screenshot({path:'/tmp/live-reduced.png'})
await b.close()
