// Run node build.mjs, serve dist/ over HTTP and pass the URL as the first argument.
// The browser context is disposable and never uses an existing player profile.
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const url=new URL(process.argv[2]||'http://127.0.0.1:8000/')
const options={executablePath:process.env.CHROMIUM_PATH}
if(process.env.BROWSER_PROXY)options.proxy={server:process.env.BROWSER_PROXY}

async function test(browser){
 const context=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:1180,height:820}})
 const page=await context.newPage()
 const errors=[]
 page.on('pageerror',err=>errors.push(err.message))
 async function enter(params){
  const opts={waitUntil:'domcontentloaded',timeout:120000}
  if(params){
   const dest=new URL(url)
   for(const [k,v] of Object.entries(params))dest.searchParams.set(k,v)
   await page.goto(dest.href,opts)
  }else await page.reload(opts)
  await page.locator('#daf-start:visible, #daf-retry:visible').first().waitFor({timeout:100000})
  assert.equal(await page.locator('#daf-retry').isVisible(),false)
  await page.locator('#daf-start').tap()
  await page.waitForFunction(()=>!document.getElementById('boot')||!document.getElementById('daf-retry').hidden,null,{timeout:100000})
  assert.equal(await page.locator('#boot').count(),0)
  assert.equal(await page.evaluate(()=>performance.getEntriesByType('navigation')[0].type),params?'navigate':'reload')
  console.log(await page.title(),params||'refresh',await page.evaluate(()=>mode))
 }
 function checkInk(){
  return page.evaluate(()=>{
   const all=backgrounds85.flatMap(g=>g.surfaces||[g])
   const save=JSON.parse(localStorage.getItem(isoKey))
   return [all.length,all.filter(x=>x.saved).length,marks.length,save.marks.length,
    Object.keys(localStorage).filter(k=>k.startsWith(isoKey+'.')&&k!==isoKey+'.other').length]
  })
 }
 function layerPainted(){
  return page.evaluate(()=>ctx.getImageData(0,0,layer.width,layer.height).data.some((v,i)=>i%4===3&&v>0))
 }
 async function stroke(){
  const at=async(x,y)=>page.evaluate(([x,y])=>{
   const r=cv.getBoundingClientRect()
   return [r.x+r.width*x/960,r.y+r.height*(y+cv.height-540)/cv.height]
  },[x,y])
  await page.mouse.move(...await at(310,310))
  await page.mouse.down()
  await page.mouse.move(...await at(505,310),{steps:14})
  await page.mouse.up()
  assert(await layerPainted())
  await page.touchscreen.tap(...await at(916,-22))
  await page.waitForFunction(()=>mode==='pilot')
 }
 function nonInk(){
  return page.evaluate(()=>{
   const {marks:ink,...game}=JSON.parse(localStorage.getItem(isoKey))
   return {game,wardrobe:localStorage.getItem('fatlife.play08.wardrobe.v1'),
    look:clothing.look,bag:flBags.state.active,cap:data.cap,marker:data.nib,cash:data.cash,
    codes:sprayCodes,levels:reserve85.levels,tape:radio.index,other:localStorage.getItem(isoKey+'.other')}
  })
 }
 await enter({spot:'loading',zona:'b'})
 await page.waitForFunction(()=>mode==='paint'&&shutter)
 // Set a non-default profile and give every PNG surface ink, including the van.
 const count=await page.evaluate(()=>{
  data.cash=27;data.cap=3;data.nib=2;reserve85.levels[3]=0;selectTape(4)
  localStorage.setItem(isoKey+'.other','keep')
  localStorage.setItem(isoKey,JSON.stringify({olderPurchases:[4,8]}))
  remember85()
  const all=backgrounds85.flatMap(g=>g.surfaces||[g])
  for(const s of all){
   const {w,h}=s.editor,c=canvas(w,h)
   c.getContext('2d').fillRect(w/2,h/2,36,26)
   if(!s.save(c))throw Error('PNG storage failed')
  }
  return all.length
 })
 assert.equal(count,48)
 await stroke()
 await page.waitForFunction(()=>marks[0]?.naturalWidth===900)
 const full=[48,48,1,1,48],empty=[48,0,0,0,0]
 assert.deepEqual(await checkInk(),full)
 await page.evaluate(()=>scene04.preparePaint('spray'))
 assert(await layerPainted())
 await page.evaluate(()=>finish('done'))
 await page.evaluate(()=>localStorage.setItem('fatlife.play08.wardrobe.v1',
  JSON.stringify({look:2,colors:[[3,2,1],[1,1,1],[0,2,1]],bag:1})))
 // A direct link is a navigation, not a refresh. All drawings must survive it.
 await enter({spot:'van'})
 await page.waitForFunction(()=>mode==='paint'&&brick===van19)
 assert.deepEqual(await checkInk(),full)
 assert(await layerPainted())
 const profile=await nonInk()
 assert.equal(profile.look,2);assert.equal(profile.bag,1);assert.equal(profile.levels[3],0)
 assert(profile.levels[profile.game.hue]<1)
 await enter()
 await page.waitForFunction(()=>mode==='paint'&&brick===van19)
 assert.deepEqual(await checkInk(),empty)
 assert.equal(await layerPainted(),false)
 assert.deepEqual(await nonInk(),profile)
 // New drawings must remain editable after the reset, until the next refresh.
 await stroke()
 await page.evaluate(()=>scene04.preparePaint('van',van19))
 assert(await layerPainted())
 await page.evaluate(()=>finish('done'))
 await enter({spot:'loading',zona:'b'})
 await page.waitForFunction(()=>mode==='paint'&&shutter)
 assert.equal(await layerPainted(),false)
 assert.deepEqual(await checkInk(),[48,1,0,0,1])
 await stroke()
 assert.deepEqual(await checkInk(),[48,1,1,1,1])
 const after=await nonInk()
 await enter()
 await page.waitForFunction(()=>mode==='paint'&&shutter)
 assert.equal(await layerPainted(),false)
 assert.deepEqual(await checkInk(),empty)
 assert.deepEqual(await nonInk(),after)
 assert.deepEqual(errors,[])
 console.log('PASS · 48 saved PNGs + shutter 14B · two real refreshes · navigation, repaint and non-ink saves')
}
;(async()=>{
 const b=await chromium.launch(options)
 try{await test(b)}finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
