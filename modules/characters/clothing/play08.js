// Play 08.7 · Shared 06G counter, including the three approved looks.
function mountClothing(inventory){
 const root='modules/characters/clothing/'
 const fitting=new URLSearchParams(location.search).get('clothing')==='test'
 const keyName='fatlife.play08.wardrobe.v1'
 const atlas01=load(root+'rivet-01/street.png?v=087'),hd01=load(root+'rivet-01/hd.png?v=087'),tabs=load(root+'rivet-01/tabs.png?v=087')
 const field=load(root+'military-m65/street.png?v=087'),coat=load(root+'military-m65/hd.png?v=087'),three=load(root+'military-m65/tabs.png?v=087')
 const looks=[],painters=[],memory=[[0,0,0],[0,0,0],[0,0,0]]
 let index=0
 const sheet=load('modules/characters/writer-e/02/poses.webp'),room=load(root+'writer-00/room.webp?v=087')
 const bags=[0,1,2].map(n=>load('modules/characters/clothing/bag'+n+'.webp'))
 let art,a=[0,0,0,0],dirty=true,gesture=null,portrait,stamp=0
 const frames=[],current=[],view=canvas(1920,1080),q=view.getContext('2d')
 view.id='camerino06g'
 Object.assign(view.style,{position:'absolute',inset:'0',pointerEvents:'none',zIndex:4,display:'none'})
 document.querySelector('main').append(view)
 view.addEventListener('contextrestored',()=>dirty=true)
 window.addEventListener('pageshow',()=>dirty=true)
 const valid=b=>Array.isArray(b)&&b.length===4&&b.every((v,i)=>Number.isInteger(v)&&v>=0&&v<(i===3?3:4))
 // Import the most recent valid selection once, without updating the test pages.
 function read(key){
  try{return JSON.parse(localStorage.getItem(key))}catch{return null}
 }
 function persist(){
  if(fitting)return
  try{localStorage.setItem(keyName,JSON.stringify({look:index,colors:memory,bag:a[3]}))}
  catch{notify85('Look disponibile solo in questa sessione')}
 }
 function restore(saved){
  const states=[[keyName,3],['fatlife.camerino.06g.looks.v3',3],['fatlife.camerino.06g.looks.v2',2]]
  for(const [key,n] of states){
   const state=read(key)
   if(!Number.isInteger(state?.look)||state.look<0||state.look>=n||
      !Array.isArray(state.colors)||state.colors.length!==n||
      !state.colors.every(row=>Array.isArray(row)&&valid([...row,state.bag])))continue
   state.colors.forEach((v,i)=>memory[i]=v.slice())
   select(state.look,false)
   set([...memory[index],state.bag],key!==keyName)
   return
  }
  const prev=read('fatlife.writer00.06g.v1')
  if(valid(prev)){set(prev);return}
  // The retired catalogue had different cuts. Reuse matching jackets and bag.
  const wear=saved?.clothing?.wear
  if(Array.isArray(wear))select(wear[2]===2?2:wear[2]===4?1:0,false)
  const bag=saved?.bags?.active??wear?.[5]
  set([0,0,0,[0,1,2].includes(bag)?bag:0],false)
 }
 const bg=load('modules/characters/clothing/room.webp'),book=load(root+'camerino-06g/book.png?v=087'),parts=load(root+'camerino-06g/parts.png?v=087')
 const ready=Promise.all([sheet,room,bg,book,parts,atlas01,hd01,tabs,three,coat,field,...bags].map(i=>i.decode())).then(()=>{
  looks.push(writer00Art(sheet,room,bags,canvas),rivet01Art(atlas01,hd01,bags,canvas),militaryArt(field,coat,bags,canvas))
  for(const look of looks)painters.push(writer06G(q,bg,look,canvas,Path2D))
  art=looks[index];portrait=painters[index]
 })
 function select(id,save=true){
  if(id===index||!looks[id])return
  index=id;art=looks[id];portrait=painters[id]
  set([...memory[id],a[3]],save)
 }
 function set(b,save=true){
  if(!valid(b))return
  a=b.slice();inventory.state.active=a[3];dirty=true;stamp++
  memory[index]=a.slice(0,3)
  if(save)persist()
 }
 function preset(){return art.presets.findIndex(p=>p.every((v,i)=>a[i]===v))}
 function step(d){
  const n=art.presets.length,p=preset()
  const next=p<0?(d>0?0:n-1):(p+n+d)%n
  set([...art.presets[next],a[3]])
 }
 function bag(d){set([...a.slice(0,3),(a[3]+d+3)%3])}
 function open(){
  gesture=null
  shop85='clothing';radio.open=radio.eject=pouch.open=pouch.caps=false
  keys={};pointer85=null;grab=null;dirty=true
  radio.clicks=[]
 }
 function close(){
  gesture=null
  // Face the street in the three-quarter pose, without moving the feet.
  scene04.h.dir=1
  shop85=false
  scene04.invalidate()
  warmUp()
  view.style.display='none'
 }
 function key(k){if(k==='0'||k==='1'||k==='2')select(+k);else if(k==='Escape'||k==='Enter')close();else if(k==='ArrowLeft')step(-1);else if(k==='ArrowRight')step(1);else if(k==='ArrowUp')bag(-1);else if(k==='ArrowDown')bag(1)}
 function frame(d,f){
  const n=d*4+f
  if(current[n]!==stamp){
   frames[n]=art.pose(a,d,f,frames[n]);current[n]=stamp
  }
  return frames[n]
 }
 function warmUp(){
  if(shop85)return
  const schedule=fn=>window.requestIdleCallback?window.requestIdleCallback(fn,{timeout:350}):setTimeout(fn,85)
  let i=0;const generation=stamp
  function next(){
   if(stamp!==generation||shop85||document.hidden)return
   frame(i%8,i>>3);if(++i<32)schedule(next)
  }
  schedule(next)
 }
 function draw(ctx,h){
  ctx.imageSmoothingEnabled=false
  ctx.drawImage(frame(h.dir,h.walking?[1,2,3,0][Math.floor(h.cycle)%4]:0),-84,-211,168,232)
 }
 // All hit areas and sprite offsets share the 448 x 286 logical grid.
 const ox=464,oy=137,rows=[92,168,244]
 const outside=(x,y)=>x<0||x>=448||y<0||y>=286
 function down(id,x,y){
  if(!gesture)gesture={id,x:x-ox,y:y-oy}
 }
 function up(e){
  if(!gesture||gesture.id!==e.pointerId)return false
  const {x,y}=gesture;gesture=null
  if(e.type!=='pointerup'||shop85!=='clothing')return true
  const [u,v]=point(e),dx=u-ox-x,dy=v-oy-y
  if(y>=-43&&y<3&&x>=21&&x<439){
   if(Math.hypot(dx,dy)<16)select(x<162?0:x<300?1:2)
  }else if(outside(x,y)){
   if(outside(x+dx,y+dy)&&Math.hypot(dx,dy)<16)close()
  }else if(Math.abs(dx)>=30&&Math.abs(dx)>Math.abs(dy)*1.3){
   if(x>=230)bag(dx<0?1:-1)
   else if(y<55)step(dx<0?1:-1)
  }else if(Math.hypot(dx,dy)<16){
   if(x>=230)bag(x<327?-1:1)
   else if(x>=24&&x<215&&y<53)step(x<127?-1:1)
   else if(x>=39&&x<208&&y>=59&&y<275){
    const row=y<130?0:y<206?1:2
    const b=a.slice();b[row]=Math.min(3,Math.floor((x-39)/42));set(b)
   }
  }
  return true
 }
 window.addEventListener('blur',()=>gesture=null)
 window.addEventListener('pagehide',()=>gesture=null)
 function paint(){
  if(!dirty)return
  portrait(a)
  q.save();q.resetTransform();q.imageSmoothingEnabled=false
  for(let id=0;id<3;id++){
   const on=index===id,ty=on?279:232
   q.drawImage(three,134*id,ty,134,46,2*(ox+26+138*id),2*(oy-(on?38:33)),268,92)
  }
  q.shadowColor='#100818c0';q.shadowBlur=14;q.shadowOffsetY=10
  q.drawImage(book,ox*2,oy*2,896,572)
  q.restore()
  q.save();q.imageSmoothingEnabled=false;q.translate(ox,oy)
  function piece(s,t,w,h,x,y){q.drawImage(parts,s,t,w,h,x,y,w,h)}
  if(index===2)q.drawImage(three,0,5,178,226,32,46,178,226)
  if(index===1)q.drawImage(tabs,0,0,178,153,32,119,178,153)
  const p=preset()
  if(index===2&&(p===1||p===2))q.drawImage(three,180,28*(p-1),89,28,85,19,89,28)
  else if(p!==0)piece(0,28*(p===-1?5:p-1),89,28,85,19)
  rows.forEach((y,i)=>{
   if(index===2){piece(147,i*56,54,56,[34,76,118,160][a[i]],y-28);return}
   if(!a[i])return
   piece(92,i*56,54,56,32,y-28)
   piece(147,i*56,54,56,[32,78,120,162][a[i]],y-28)
  })
  if(a[3]){
   const s=(a[3]-1)*165
   piece(s,176,160,161,246,50)
   piece(s+160,304,4,33,406,178)
   piece(s,343,160,46,246,215)
  }
  q.restore();view.style.display='block';dirty=false
 }
 return {open,close,paint,key,down,up,ready,warmUp,fitting,restore,draw,get look(){return index},get selection(){return a.slice()}}
}
