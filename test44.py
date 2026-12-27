import os
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':960,'height':540},has_touch=True)
 errors=[]
 page.on('pageerror',lambda e:(print(e.stack[:300]),errors.append(e)))
 page.goto(Path('dist/index.html').resolve().as_uri())
 ev=page.evaluate
 def wait(s):page.wait_for_function(s,timeout=14000);page.wait_for_timeout(200)
 def snap(n):page.screenshot(path='/tmp/'+n+'.png')
 def tap(x,y):page.touchscreen.tap(x,y);page.wait_for_timeout(200)
 wait('!!pouch?.pack && fatModules.characters.cast.length===50')
 print(ev('[hero85,day44,view85]'))
 page.screenshot(path='dist/preview.png')
 print(ev('[stops44,fatModules.characters.cast.length]'))
 tap(90,30);wait('overview85')
 page.screenshot(path='dist/map.png')
 tap(*ev('[stops44[3].a,stops44[3].b]'));wait('route85.length>0')
 print(ev('''()=>{
 const h=hero85
 const log=[]
 for(const s of [...stops44,stops44[0]]){
  walk85(...grid44.project(...s.pos))
  let count=0
  while(route85.length&&count++<2000){
    move85(.05)
    if(!district.canStand(h.X,h.Y))throw Error('collision')
  }
  if(Math.hypot(h.X-s.pos[0],h.Y-s.pos[1])>.01)throw Error('blocked '+s.name)
  view85.ready=false;pilotStreet()
  log.push([s.name,count])
 }
 const cast=fatModules.characters.cast
 if(cast.length!==50||cast.some(n=>!district.canStand(n.X,n.Y)))throw Error('cast')
 return log
}'''))
 assert not errors
 print(ev('''()=>{
 const cast=fatModules.characters.cast
 const before=cast.map(n=>[n.X,n.Y])
 for(let i=0;i<240;i++){
  clock85=.05;fatDraw('characters','world')
  if(cast.some(n=>!district.canStand(n.X,n.Y)))throw Error('npc collision')
 }
 grid44.place(hero85,5.5,1.5);view85.ready=false
 return cast.filter((n,i)=>n.X!==before[i][0]||n.Y!==before[i][1]).length
 }'''))
 page.wait_for_timeout(200)
 tap(530,230);wait('shop85');page.keyboard.press('Escape');wait('!shop85')
 page.mouse.move(620,265);page.mouse.down()
 wait('pointer85?.driving && hero85.moving')
 page.mouse.up();wait('pointer85===null&&!hero85.moving')
 assert not errors
