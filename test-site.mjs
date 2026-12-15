import {chromium} from 'playwright-core'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
const page=await browser.newPage({reducedMotion:'reduce'})
let sending=false,called=0,errors=[]
page.on('pageerror',e=>errors.push(String(e)))
page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
await page.route('**/*',async r=>{
 const u=new URL(r.request().url())
 if(u.hostname==='formsubmit.co'){
  called++
  assert.equal(r.request().postDataJSON().Email,'guest@example.com')
  return r.fulfill({json:{success:sending}})
 }
 if(u.hostname!=='lodge.test')return r.abort()
 const file=u.pathname.slice(1)||'index'
 return r.fulfill({path:resolve('dist',file.includes('.')?file:file+'.html')})
})
try{
for(const path of ['','weddings','stays','experiences','retreats','wineries']){
 await page.goto('https://lodge.test/'+path)
 await page.evaluate(()=>document.fonts.ready)
 for(const width of [1440,1280,920,768,390,320]){
  await page.setViewportSize({width,height:width<600?844:900})
  const m=await page.evaluate(()=>{
   const rect=q=>document.querySelector(q).getBoundingClientRect()
   return [document.body.scrollWidth,Math.round(rect('h1').height/parseFloat(getComputedStyle(document.querySelector('h1')).lineHeight)),[...document.querySelectorAll('a, h1, h2, h3, p, article, button,form')].filter(e=>e.scrollWidth>e.clientWidth+3&&e.clientWidth).map(e=>e.tagName+' '+e.className)]})
  if(m[0]>width||m[1]!==2||m[2].length)console.log('layout',path,width,m)
  if(['','weddings'].includes(path)&&[1440,390,768].includes(width))await page.screenshot({path:'../'+(path||'home')+width+'.png'})
 }
 await page.getByRole('button',{name:'Open menu'}).click()
 await page.locator('nav a').first().click()
 await page.locator('summary').first().click()
 if(!path)await page.locator('.choices button').last().click()
 await page.locator('input[type=range]').fill('2')
 await page.locator('.sampler a').first().click()
 assert.ok(await page.locator('select').inputValue())
 await page.locator('input[name=site]').fill('example.com')
 await page.locator('input[type=email]').fill('guest@example.com')
 sending=false
 await page.locator('form button.action').click()
 await page.locator('[role=alert]').waitFor({timeout:2600})
 sending=true
 await page.locator('form button.action').click()
 await page.getByText('Request received.').waitFor({timeout:2000})
}
console.log({called,errors})
assert.equal(called,12);assert.equal(errors.length,0)
}finally{await browser.close()}
