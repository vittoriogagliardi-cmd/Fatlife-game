// Isolated movement preview. Positions, renderer, wall sections and routing from Play 08.6.
const mode='pilot',overview85=false,root='modules/characters/writer-e/'
let clock85=0,time=0,trial08=null,rate=1,pressed=null,previous=null,live=false
const walk=Array.from({length:8},(_,i)=>load(root+i+'.webp')),idle=load(root+'idle.webp')
const cycleLength=108/(128*Math.SQRT2),labels=['E','SE','S','SO','O','NO','N','NE']
const pad=document.getElementById('screen1'),statusEl=document.getElementById('state')
const ui=document.getElementById('testUI'),tips=document.getElementById('tips')
const keys=new Set()
stageEl.append(ui)
function stop(){
 path=[];task='';walkTo='';pressed=null;keys.clear();h.walking=false;h.cycle=0
}
function resetWriter(){
 stop();relocate=true
 const spawn=stops[0]
 h.x=spawn[0];h.y=spawn[1];h.dir=1;center();invalidate()
}
function heading(a,b){
 const radians=Math.atan2(b,a),delta=radians-h.dir*Math.PI/4
 // Small hysteresis to suppress touch jitter on the 22.5 degree boundaries.
 if(h.walking&&Math.abs(Math.atan2(Math.sin(delta),Math.cos(delta)))<Math.PI/7)return h.dir
 return (Math.round(radians*4/Math.PI)+8)%8
}
function move(dt){
 elapsed+=dt;tickPeople(dt)
 let a=Number(keys.has('ArrowRight')||keys.has('d'))-Number(keys.has('ArrowLeft')||keys.has('a'))
 let b=Number(keys.has('ArrowDown')||keys.has('s'))-Number(keys.has('ArrowUp')||keys.has('w'))
 if(pressed&&(pressed.drag||performance.now()-pressed.at>140)){
   pressed.drag=true
   const [sx,sy]=screen(h.x,h.y)
   a=pressed.u*2-sx;b=pressed.v*2-sy
   if(Math.hypot(a,b)<34)a=b=0
   b*=2
 }
 const manual=!!(a||b)
 let u=0,v=0
 if(manual){
   path=[];task=''
   const angle=heading(a,b)*Math.PI/4
   u=Math.cos(angle)+Math.sin(angle);v=Math.sin(angle)-Math.cos(angle)
   if(Math.abs(u)<1e-10)u=0
   if(Math.abs(v)<1e-10)v=0
 }else if(path.length){
   u=path[0][0]-h.x;v=path[0][1]-h.y
 }else {h.walking=false;h.cycle=0;return}
 const length=Math.hypot(u,v),k=length<1e-8?1:Math.min(1,dt*cycleLength*rate/length)
 let x=h.x+u*k,y=h.y+v*k
 if(!clear([h.x,h.y],[x,y])){
   if(!manual){stop();return}
   // Keep the intended direction on contact instead of drifting along a wall.
   h.walking=false;h.cycle=0;return
 }
 const dx=x-h.x,dy=y-h.y,distance=Math.hypot(dx,dy)
 if(distance>1e-8){
   h.dir=heading(dx-dy,dx+dy)
   h.x=x;h.y=y
   h.cycle=(h.cycle+distance/cycleLength)%1
   h.walking=true
 }
 if(!manual&&k===1){path.shift();if(!path.length)stop()}
}
function writer(g){
 const [x,y]=screen(h.x,h.y),d=h.dir
 g.save()
 shadow(g,x,y,scale()*3*actorScale)
 g.imageSmoothingEnabled=false
 if(h.walking){
   const f=Math.floor(h.cycle*24+1e-7)%24
   const a=d*Math.PI/4,co=Math.cos(a),si=Math.sin(a)
   for(const side of [-1,1]){
     const p=(f/24+(side===1?.5:0))%1,t=clamp((p-.54)/.46),arc=Math.sin(Math.PI*t)
     const r=108*(.27-p+.5*(t-Math.sin(2*Math.PI*t)/(2*Math.PI)))+4
     g.fillStyle='rgba(21,12,30,'+(.34*(1-arc*arc))+')';g.beginPath()
     g.ellipse(x+co*r-side*si*10.3,y+.5*(si*r+co*side*10.3),10+7*Math.abs(co),3.3+2*Math.abs(si),Math.atan2(.5*si,co),0,2*Math.PI)
     g.fill()
   }
   g.drawImage(walk[d],(f%8)*168,Math.floor(f/8)*232,168,232,x-84,y-211,168,232)
 }else g.drawImage(idle,(d%4)*128,(d>>2)*208,128,208,x-64,y-193,128,208)
 g.restore()
}
function coords(e){
 const r=pad.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height
 return [960*(rotated?v:u),540*(rotated?1-u:v)]
}
pad.oncontextmenu=e=>e.preventDefault()
pad.onpointerdown=e=>{
 if(!live||pressed||e.button>0)return
 e.preventDefault();tips.hidden=true
 const [u,v]=coords(e)
 path=[];task=''
 pressed={u,v,ox:u,oy:v,id:e.pointerId,at:performance.now(),drag:false}
 try{pad.setPointerCapture(e.pointerId)}catch{}
}
pad.onpointermove=e=>{
 if(!pressed||e.pointerId!==pressed.id)return
 const [u,v]=coords(e)
 pressed.u=u;pressed.v=v
 if(Math.hypot(u-pressed.ox,v-pressed.oy)>6)pressed.drag=true
}
function release(e){
 if(!pressed||e.pointerId!==pressed.id)return
 const p=pressed
 stop()
 if(!p.drag&&e.type==='pointerup'&&performance.now()-p.at<=140){
   const [x,y]=screen(h.x,h.y)
   if(Math.hypot(2*p.u-x,2*p.v-y)>34)target(p.u,p.v)
 }
}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(ev,release)
window.addEventListener('pointerup',release)
window.addEventListener('pointercancel',release)
const buttons=Array.from(ui.querySelectorAll('[data-rate]'))
function setRate(value){
 rate=value
 for(const btn of buttons)btn.setAttribute('aria-pressed',String(Number(btn.dataset.rate)===value))
}
for(const btn of buttons)btn.onclick=()=>setRate(Number(btn.dataset.rate))
document.getElementById('home').onclick=()=>{resetWriter();tips.hidden=false}
window.addEventListener('keydown',e=>{
 if(!live)return
 if(e.key==='Home')resetWriter()
 else if(e.key==='Escape')stop()
 else if(['1','2','3'].includes(e.key))setRate([.8,1,1.2][Number(e.key)-1])
 else if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','w','s','a','d'].includes(e.key)){
    e.preventDefault();keys.add(e.key);tips.hidden=true
 }
})
window.addEventListener('keyup',e=>keys.delete(e.key))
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
 const all=[...sources,...wallImages,...dressing.images,...piazze.images,residentAtlas,...walk,idle]
 let count=0
 await Promise.all(all.map(async img=>{
  await img.decode()
  if(!img.naturalWidth)throw Error('Missing artwork')
  document.getElementById('progress').textContent='Writer E · '+Math.round(100*++count/all.length)+'%'
 }))
 if(idle.naturalWidth!==512||idle.naturalHeight!==416||walk.some(o=>o.naturalWidth!==1344||o.naturalHeight!==696))throw Error('Incomplete sprite sheet')
 landscapePlay=true;refit();start();live=true
 document.getElementById('boot').hidden=true
 ui.hidden=false;requestAnimationFrame(frame)
}
return {boot}
})(g)
scene04.boot().catch(trialError)
