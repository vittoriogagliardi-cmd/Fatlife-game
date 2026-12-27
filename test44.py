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
 wait('!!pouch?.pack && lightFrames.every(i=>i.naturalWidth)')
 print(ev('[hero85,day44,view85]'))
 page.screenshot(path='dist/preview.png')
 assert ev('''()=>{for(let i=0;i<11;i++)for(let j=0;j<6;j++){
 const [X,Y]=grid44.inverse(...grid44.project(i+.5,j+.5))
 if(X!==i+.5||Y!==j+.5)return false}
 return true}''')
 assert ev('''()=>[8,13,18.5,23,0].every((hr,i)=>light44(new Date(2026,0,1,hr|0,hr%1*60)).from===[0,1,2,3,3][i])''')
 tap(550,210);wait('shop85');page.keyboard.press('Escape');wait('!shop85')
 tap(90,30);wait('overview85')
 tap(430,366);wait('!overview85 && !route85.length')
 print(ev('hero85'))
 assert ev('hero85.Z===-1')
 page.keyboard.down('ArrowUp');page.wait_for_timeout(550);page.keyboard.up('ArrowUp')
 wait('!hero85.moving')
 assert ev('hero85.Y<3.3')
 assert not errors
 assert ev('''()=>{
 const dirs=new Set()
 for (const [a,b] of [[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]]){
 grid44.place(hero85,5.5,1.5)
 keys={ArrowRight:a>0,ArrowLeft:a<0,ArrowUp:b<0,ArrowDown:b>0}
 move85(.04)
 if(Math.abs(Math.hypot(hero85.X-5.5,hero85.Y-1.5)-.1)>1e-6)return false
 dirs.add(hero85.row+':'+hero85.flip)
 }
 keys={}
 for(let i=0;i<100;i++){keys.ArrowUp=true;move85(.04)}
 keys={}
 return dirs.size===8&&hero85.Y>=.36&&!hero85.moving
 }''')
 ev('grid44.place(hero85,5.5,1.5);view85.ready=false')
 page.wait_for_timeout(200)
 page.mouse.move(620,265);page.mouse.down()
 wait('pointer85?.driving && hero85.moving')
 page.mouse.up()
 wait('pointer85===null&&!hero85.moving')
 ev('''()=>{const Native=Date;window.Date=class extends Native {constructor(){super(2026,0,1,window.mockHour||0,0)}};window.mockHour=23}''')
 wait('day44.label==="23:00"')
 ev('window.mockHour=0');wait('day44.label==="00:00" && day44.from===3')
 ev('window.mockHour=13');wait('day44.label==="13:00" && day44.from===1')
 assert not errors
 print('OK')
