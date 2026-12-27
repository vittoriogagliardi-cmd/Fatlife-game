// X,Y are continuous cell coordinates. x,y are the projected foot position.
const grid44={
 project(X,Y,Z=Y>=3?-1:0){return [155+22*(X-Y),296+22*(X+Y)-4*Z]},
 inverse(x,y){
  const v=(y-x-141)/44
  const flat=v<3?v:Math.max(3,v-4/44)
  return [flat+(x-155)/22,flat]
 },
 place(h,X,Y){
  h.X=clamp(X,.28,10.72);h.Y=clamp(Y,.36,5.72);h.Z=h.Y>=3?-1:0
  ;[h.x,h.y]=this.project(h.X,h.Y,h.Z)
 }
}
grid44.place(hero85,5.5,1.5)
hero85.row=3
const lightFrames=FAT_LIGHTS.map(src=>{const im=new Image();im.src=src;return im})
// Device local time, including on resume. Hold deep night between 23 and 05.
function light44(date=new Date()){
 const minute=date.getHours()*60+date.getMinutes()+date.getSeconds()/60
 const stops=[[0,3],[300,3],[480,0],[780,1],[1110,2],[1380,3],[1440,3]]
 const i=stops.findIndex(([m])=>m>minute)
 const [a,from]=stops[i-1],[b,to]=stops[i],q=(minute-a)/(b-a)
 const mix=q*q*(3-2*q)
 const exposure=[1.05,1,.91,.67]
 return {from,to,mix,brightness:exposure[from]*(1-mix)+exposure[to]*mix,
 label:[date.getHours(),date.getMinutes()].map(n=>String(n).padStart(2,'0')).join(':')}
}
let day44=light44()
function backdrop44(){
 const {from,to,mix}=day44
 const ready=im=>im.complete&&im.naturalWidth>0
 const base=ready(lightFrames[from])?lightFrames[from]:lightFrames.find(ready)
 if(base)g.drawImage(base,0,0)
 if(from!==to&&ready(lightFrames[to])){g.globalAlpha=mix;g.drawImage(lightFrames[to],0,0);g.globalAlpha=1}
}
function walk85(x,y,job=''){
 const [X,Y]=grid44.inverse(x,y)
 if(X<0||X>11||Y<0||Y>6)return
 guide85=false;notice85='';job85=job
 route85=[[clamp(X,.28,10.72),clamp(Y,.36,5.72)]]
}
function move85(dt){
 const h=hero85
 h.moving=false
 if(overview85)return
 let u=Number(!!keys.ArrowRight)-Number(!!keys.ArrowLeft)
 let v=Number(!!keys.ArrowDown)-Number(!!keys.ArrowUp)
 let speed=keys.Shift?4.3:2.5
 if(pointer85&&time-pointer85.at>.24){
  pointer85.driving=true
  u=pointer85.x-(h.x-view85.x)*scale85
  v=pointer85.y-(h.y-view85.y)*scale85
  const d=Math.hypot(u,v)
  if(d<18){route85=[];job85='';return}
  speed=d>148?4.3:2.5
 }
 let dx,dy
 if(u||v){
  route85=[];job85='';guide85=false
  const angle=Math.round(Math.atan2(v,u)*4/Math.PI)*Math.PI/4
  dx=Math.cos(angle)+Math.sin(angle);dy=Math.sin(angle)-Math.cos(angle)
 }else if(route85.length){
  dx=route85[0][0]-h.X;dy=route85[0][1]-h.Y;speed=3.25
 }else return
 const dist=Math.hypot(dx,dy),step=Math.min(speed*dt,dist)
 const X=h.X,Y=h.Y
 if(dist>1e-8)grid44.place(h,X+dx*step/dist,Y+dy*step/dist)
 const ax=h.X-X,ay=h.Y-Y,travel=Math.hypot(ax,ay)
 if(travel>1e-7){face85(h,ax-ay,ax+ay);h.cycle+=travel*3.4;h.moving=true}
 if(route85.length&&dist<=step+1e-8){
  route85=[];h.moving=false
  if(job85==='shop'){h.row=5;h.flip=false;shop85=true}
  job85=''
 }
}
function target85(a,b){
 if(a<248&&b<54){overview85=!overview85;guide85=false;return}
 const x=a/scale85+view85.x,y=b/scale85+view85.y
 overview85=false
 if(x>=177&&x<=375&&y<=x+141&&y>=x+62){
  walk85(...grid44.project(5.5,.57),'shop')
 }else walk85(x,y)
}
function pilotStreet(){
 const h=hero85,v=view85
 day44=light44()
 box(0,0,960,540,'#111522')
 scale85=overview85?.74:2
 const factor=v.ready&&!overview85?1-Math.exp(-clock85*12):1
 v.x=overview85?257-480/scale85:(v.x||0)+(h.x-480/scale85-(v.x||0))*factor
 v.y=overview85?350-270/scale85:(v.y||0)+(h.y-320/scale85-(v.y||0))*factor
 v.ready=!overview85
 g.save();g.scale(scale85,scale85);g.translate(-Math.round(v.x),-Math.round(v.y))
 g.imageSmoothingEnabled=false
 if(fatDraw('environment','world')!==true)backdrop44()
 fatDraw('props','world')
 if(route85.length){
  g.strokeStyle=gold;g.lineWidth=1.5;g.beginPath();g.ellipse(...grid44.project(...route85[0]),5,3,0,0,7);g.stroke()
 }
 if(fatDraw('characters','world')!==true)sprite85(h,h.moving)
 fatDraw('props','foreground')
 g.restore()
 box(12,12,231,34,'#100c1eeb');txt(overview85?'◀ TORNA IN STRADA':'MOTT HAVEN  /  MAPPA',127,29,16,gold)
 box(849,12,99,34,'#100c1eeb');txt(day44.label,899,29,17,paper)
 if(overview85)return
 if(shop85){counter85();return}
 if(guide85||time<expiry85){
 const hint=guide85?'Tocca la strada per muoverti · Tocca la vetrina per entrare':notice85
 box(12,490,560,36,'#100c1ee8');txt(hint,25,508,15,paper,'left')
 }
}
