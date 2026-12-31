// Isolated movement preview. Positions, renderer, wall sections and routing from Play 08.6.
const mode='pilot',overview85=false
let clock85=0,time=0,trial08=null,pointer85=null,previous=null,live=false
const sheet=load('modules/characters/writer-e/02/poses.webp')
const labels=['E','SE','S','SO','O','NO','N','NE']
const pad=document.getElementById('screen1'),statusEl=document.getElementById('state')
const ui=document.getElementById('testUI'),tips=document.getElementById('tips')
let keys={}
stageEl.append(ui)
function stop(){
 path=[];task='';walkTo='';pointer85=null;keys={};h.walking=false
}
function resetWriter(){
 stop();h.cycle=0;relocate=true
 const spawn=stops[0]
 h.x=spawn[0];h.y=spawn[1];h.dir=1;center();invalidate()
}
// Play 08.2 movement with a common ceiling for touch, routing and keyboard.
const MAX_SPEED=4*2/3,BASE_SPEED=2.55
 function move(dt){
   if(overview85)return
   elapsed+=dt;tickPeople(dt)
   const pressed=(k,s)=>+(!!keys[k]||!!keys[s])
   let a=pressed('ArrowRight','d')-pressed('ArrowLeft','a'),b=pressed('ArrowDown','s')-pressed('ArrowUp','w')
   let speed=MAX_SPEED,manual=!!(a||b)
   if(pointer85&&(pointer85.driving||time-pointer85.at>.16)){
    pointer85.driving=true;manual=true
    const [x,y]=screen(h.x,h.y)
    a=2*pointer85.x-x;b=2*pointer85.y-y
    let dist=Math.hypot(a,b)
    if(dist<34)a=b=0
    // Keep the original drag thresholds and ease up to the new cap.
    const blend=clamp((dist-322)/112)
    speed=BASE_SPEED+(MAX_SPEED-BASE_SPEED)*blend*blend*(3-2*blend)
    b*=2
   }
   h.walking=false
   let u=a+b,v=b-a
   if(manual){trial08=null;if(wide)center();wide=false;if(path.length)path=[];task='';walkTo='';active=true}
   else if(path.length){u=path[0][0]-h.x;v=path[0][1]-h.y;speed=MAX_SPEED}
   else return
   const length=Math.hypot(u,v)
   let k=length<1e-6?1:Math.min(1,speed*dt/length)
   let x=h.x+u*k,y=h.y+v*k
   if(!clear([h.x,h.y],[x,y])){
     if(!manual){path=[];task='';return}
     if(valid(x,h.y))y=h.y
     else if(valid(h.x,y))x=h.x
     else return
   }
   const dx=x-h.x,dy=y-h.y,dist=Math.hypot(dx,dy)
   if(dist>1e-6){
     h.dir=(Math.round(Math.atan2(dx+dy,dx-dy)*4/Math.PI)+8)%8
     h.x=x;h.y=y;h.cycle+=dist*3.4;h.walking=true
   }
   if(k===1&&!manual){
     path.shift()
     if(!path.length){
       h.walking=false
       const job=task;task='';walkTo=''
     }
   }
 }
// Preserve the Test 02 animation and on-screen size. Only the player uses
// the alternate sample grids. A cell is always rendered at 168 x 232.
const looks=[sheet],lookButtons=Array.from(ui.querySelectorAll('[data-look]'))
let look=1
function sampleSheet(n){
 const atlas=layer(4*21*n,8*29*n)
 const pen=atlas.getContext('2d')
 pen.imageSmoothingEnabled=true
 pen.imageSmoothingQuality='high'
 pen.drawImage(sheet,0,0,atlas.width,atlas.height)
 return atlas
}
function chooseLook(id){
 look=id
 for(const button of lookButtons)button.setAttribute('aria-pressed',String(Number(button.dataset.look)===id))
}
for(const button of lookButtons)button.onclick=()=>chooseLook(Number(button.dataset.look))
function writer(g){
 const [x,y]=screen(h.x,h.y)
 const pose=h.walking?[1,2,3,0][Math.floor(h.cycle)%4]:0
 g.save()
 shadow(g,x,y,scale()*3*actorScale)
 g.imageSmoothingEnabled=false
 const w=21*(8-look),height=29*(8-look)
 g.drawImage(looks[look],w*pose,height*h.dir,w,height,x-84,y-211,168,232)
 g.restore()
}
function coords(e){
 const r=pad.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height
 return [960*(rotated?v:u),540*(rotated?1-u:v)]
}
pad.oncontextmenu=e=>e.preventDefault()
pad.onpointerdown=e=>{
 if(!live||pointer85||e.button>0)return
 e.preventDefault();tips.hidden=true
 const [x,y]=coords(e)
 pointer85={x,y,ox:x,oy:y,id:e.pointerId,at:time}
 try{pad.setPointerCapture(e.pointerId)}catch{}
}
pad.onpointermove=e=>{
 const p=pointer85
 if(p?.id!==e.pointerId)return
 ;[p.x,p.y]=coords(e)
 if((p.x-p.ox)**2+(p.y-p.oy)**2>49)p.driving=true
}
function release(e){
 if(pointer85?.id!==e.pointerId)return
 const p=pointer85;pointer85=null
 if(!p.driving&&e.type==='pointerup')target(p.x,p.y)
}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(ev,release)
window.addEventListener('pointerup',release)
window.addEventListener('pointercancel',release)
document.getElementById('home').onclick=()=>{resetWriter();tips.hidden=false}
window.addEventListener('keydown',e=>{
 if(!live)return
 if(e.key==='Home')resetWriter()
 else if(e.key==='Escape')stop()
 else if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','w','s','a','d'].includes(e.key)){
    e.preventDefault();keys[e.key]=true;tips.hidden=true
 }
})
window.addEventListener('keyup',e=>delete keys[e.key])
function suspend(){stop();previous=null}
function resume(){
 if(!live)return
 suspend();center();invalidate();refit()
 for(const o of pieces){o.failed=false;o.retries=0}
}
for(const name of ['blur','pagehide','orientationchange'])window.addEventListener(name,suspend)
for(const name of ['pageshow','online'])window.addEventListener(name,resume)
document.addEventListener('visibilitychange',()=>document.hidden?suspend():resume())
cv.addEventListener('contextlost',e=>{e.preventDefault();suspend()})
cv.addEventListener('contextrestored',()=>{initTiles();resume()})
function frame(now){
 if(!document.hidden){
   clock85=previous===null?0:Math.min(.08,Math.max(0,(now-previous)/1000))
   previous=now;time+=clock85
   if(clock85>0)move(clock85)
   renderHD()
   const desc=(h.walking?'Passo':'Fermo')+' · '+labels[h.dir]
   if(statusEl.textContent!==desc)statusEl.textContent=desc
 }
 requestAnimationFrame(frame)
}
async function boot(){
 const all=[...sources,...wallImages,...dressing.images,...piazze.images,residentAtlas,sheet]
 let count=0
 await Promise.all(all.map(async img=>{
  await img.decode()
  if(!img.naturalWidth)throw Error('Missing artwork')
  document.getElementById('progress').textContent='Writer E · '+Math.round(100*++count/all.length)+'%'
 }))
 if(sheet.naturalWidth!==672||sheet.naturalHeight!==1856)throw Error('Incomplete sprite sheet')
 looks[1]=sampleSheet(7);looks[2]=sampleSheet(6)
 chooseLook(1)
 landscapePlay=true;refit();start();live=true
 document.getElementById('boot').hidden=true
 ui.hidden=false;requestAnimationFrame(frame)
}
return {boot}
})(g)
scene04.boot().catch(trialError)
