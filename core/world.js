const district=fatModules.environment
const grid44={
 environmentId:'mott-haven-10',
 project(X,Y,Z=district.elevation(X,Y)){return [155+22*(X-Y),296+22*(X+Y)-4*Z]},
 inverse(x,y){
  const X=(x+y-451)/44,Y=(y-x-141)/44
  return district.elevation(X,Y)===0?[X,Y]:[X-1/11,Y-1/11]
 },
 place(h,X,Y){
  if(!district.canStand(X,Y))return false
  h.X=X;h.Y=Y;h.Z=district.elevation(X,Y)
  ;[h.x,h.y]=this.project(X,Y,h.Z)
  return true
 }
}
const {minX,minY,maxX,maxY}=district.bounds
const streets=new Map(),id44=(x,y)=>(y-minY)*(maxX-minX)+x-minX
for(let y=minY;y<maxY;y++)for(let x=minX;x<maxX;x++)
 if(district.canStand(x+.5,y+.5))streets.set(id44(x,y),[x+.5,y+.5])
function clear44(a,b){
 const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])*10)
 for(let i=1;i<=n;i++)if(!district.canStand(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false
 return true
}
function near44(x,y,visible=false){
 let best=Infinity,found
 for(const p of streets.values()){
  const d=(p[0]-x)**2+(p[1]-y)**2
  if(d<best&&(!visible||d<5&&clear44([x,y],p))){best=d;found=p}
 }
 return found
}
const neighbors=new Map()
function links44(p){
 if(!neighbors.has(p)){
  const [x,y]=p.map(Math.floor),list=[]
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   if(!i&&!j||x+i<minX||x+i>=maxX)continue
   const q=streets.get(id44(x+i,y+j))
   if(q&&clear44(p,q))list.push(q)
  }
  neighbors.set(p,list)
 }
 return neighbors.get(p)
}
function path44(start,end){
 if(clear44(start,end))return [end]
 const first=near44(...start,true),last=near44(...end,true)
 if(!first||!last)return []
 const prev=new Map([[first,null]]),queue=[first]
 for(let i=0;i<queue.length&&!prev.has(last);i++){
  const p=queue[i]
  for(const q of links44(p))if(!prev.has(q)){prev.set(q,p);queue.push(q)}
 }
 if(!prev.has(last))return []
 const path=[end]
 for(let p=last;p;p=prev.get(p))path.push(p)
 const result=[]
 let p=start
 for(let i=path.length-1;i>=0;i--){
  while(i>0&&clear44(p,path[i-1]))i--
  result.push(p=path[i])
 }
 return result
}
function walk85(x,y,job=''){
 let end=grid44.inverse(x,y)
 if(!district.canStand(...end))end=near44(...end)
 route85=path44([hero85.X,hero85.Y],end)
 guide85=false;notice85='';job85=route85.length?job:''
 if(!route85.length)notify85('Passaggio chiuso')
}
const stops44=district.centers.map(({name,X,Y},i)=>{
 const offset=[[0,0],[4,0],[3,-5],[2,-8],[1,-5],[0,0],[2,0],[1,-5],[2,-5],[4,-4]][i]
 return {name,pos:near44(X+offset[0],Y+offset[1])}
})
function mini44(){
 const mx=x=>60+(x-minX)*5.6,my=y=>111+(y-minY)*5.6
 box(0,0,960,540,'#101323')
 txt('MOTT HAVEN   /   1985',480,57,22,gold)
 for(const o of district.items)if(['road','walk','yard','building','grass','sand'].includes(o.type))
 box(mx(o.x),my(o.y),o.w*5.6,o.d*5.6,o.type==='road'?'#27263c':o.color)
 g.beginPath();g.moveTo(mx(hero85.X),my(hero85.Y))
 for(let [x,y] of route85)g.lineTo(mx(x),my(y))
 g.strokeStyle=gold;g.lineWidth=3;g.stroke()
 for(const [i,s] of stops44.entries()){
  const [x,y]=s.pos;s.a=mx(x);s.b=my(y)-42
  box(s.a-65,s.b-18,130,36,'#151326ef')
  txt(i?s.name:"BIG SAL’S",s.a,s.b,17,i?paper:gold)
 }
 g.beginPath();g.arc(mx(hero85.X),my(hero85.Y),8,0,7);g.fillStyle='#ff623c';g.fill();g.strokeStyle='white';g.stroke()
 txt('Tocca un nome per raggiungerlo a piedi',480,462,19,paper)
 txt('Il punto rosso indica la tua posizione',480,495,15,mint)
}
grid44.place(hero85,5.5,1.5)
hero85.row=3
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
 if(dist>1e-8){
 const a=X+dx*step/dist,b=Y+dy*step/dist
 if(!grid44.place(h,a,b)){
  if(route85.length){route85=[];job85='';notify85('Passaggio chiuso')}
  else if(!grid44.place(h,a,Y))grid44.place(h,X,b)
 }
 }
 const ax=h.X-X,ay=h.Y-Y,travel=Math.hypot(ax,ay)
 if(travel>1e-7){face85(h,ax-ay,ax+ay);h.cycle+=travel*3.4;h.moving=true}
 if(route85.length&&dist<=step+1e-8){
  route85.shift();if(route85.length)return;h.moving=false
  if(job85==='shop'){h.row=5;h.flip=false;shop85=true}
  job85=''
 }
}
function target85(a,b){
 if(a<248&&b<54){overview85=!overview85;guide85=false;return}
 if(overview85){
  const s=stops44.find(s=>Math.abs(a-s.a)<72&&Math.abs(b-s.b)<25)
  if(s){overview85=false;walk85(...grid44.project(...s.pos));notify85('Verso '+s.name)}
  return
 }
 const x=a/scale85+view85.x,y=b/scale85+view85.y
 overview85=false
 if(x>=177&&x<=375&&y<=x+141&&y>=x+62){
  walk85(...grid44.project(5.5,.57),'shop')
 }else walk85(x,y)
}
function pilotStreet(){
 const h=hero85,v=view85
 day44=light44()
 if(overview85){v.ready=false;mini44();box(12,12,231,34,'#100c1eeb');txt('◀ TORNA IN STRADA',127,29,16,gold);return}
 box(0,0,960,540,'#111522')
 scale85=1.5
 const factor=v.ready&&!overview85?1-Math.exp(-clock85*12):1
 v.x=overview85?257-480/scale85:(v.x||0)+(h.x-480/scale85-(v.x||0))*factor
 v.y=overview85?350-270/scale85:(v.y||0)+(h.y-320/scale85-(v.y||0))*factor
 v.ready=!overview85
 g.save();g.scale(scale85,scale85);g.translate(-Math.round(v.x),-Math.round(v.y))
 g.imageSmoothingEnabled=false
 fatDraw('environment','world')
 fatDraw('props','world')
 if(route85.length){
  g.strokeStyle=gold;g.lineWidth=1.5;g.beginPath();g.ellipse(...grid44.project(...route85.at(-1)),5,3,0,0,7);g.stroke()
 }
 fatDraw('characters','world');sprite85(h,h.moving);fatDraw('characters','front')
 fatDraw('props','foreground')
 g.restore()
 box(12,12,231,34,'#100c1eeb');txt(overview85?'◀ TORNA IN STRADA':'MOTT HAVEN  /  MAPPA',127,29,16,gold)
 box(849,12,99,34,'#100c1eeb');txt(day44.label,899,29,17,paper)
 if(overview85)return
 if(shop85){counter85();return}
 if(guide85||time<expiry85){
 const hint=guide85?'Tocca la strada o scegli un isolato dalla mappa':notice85
 box(12,490,560,36,'#100c1ee8');txt(hint,25,508,15,paper,'left')
 }
}
