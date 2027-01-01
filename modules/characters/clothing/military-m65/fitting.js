function mountClothing(inventory){
 const keyName='fatlife.camerino.06g.looks.v3'
 const atlas01=load('__STREET__'),hd01=load('__HD__'),tabs=load('__TABS__')
 const field=load('__FIELD__'),coat=load('__COAT__'),three=load('__THREE__')
 const looks=[],painters=[],memory=[[0,0,0],[0,0,0],[0,0,0]]
 let index=2
 const sheet=load('modules/characters/writer-e/02/poses.webp'),room=load('__ROOM__')
 const bags=[0,1,2].map(n=>load('modules/characters/clothing/bag'+n+'.webp'))
 let art,a=[0,0,0,0],dirty=true,gesture=null,portrait,stamp=0
 const frames=[],current=[],view=canvas(1920,1080),q=view.getContext('2d')
 Object.assign(view.style,{position:'absolute',inset:'0',pointerEvents:'none',zIndex:4,display:'none'})
 document.querySelector('main').append(view)
 view.addEventListener('contextrestored',()=>dirty=true)
 window.addEventListener('pageshow',()=>dirty=true)
 const valid=b=>Array.isArray(b)&&b.length===4&&b.every((v,i)=>Number.isInteger(v)&&v>=0&&v<(i===3?3:4))
 try{
  const prev=JSON.parse(localStorage.getItem('fatlife.writer00.06g.v1'))
  if(valid(prev)){memory[0]=prev.slice(0,3);a[3]=prev[3]}
  const stored=localStorage.getItem(keyName)
  const state=JSON.parse(stored||localStorage.getItem("fatlife.camerino.06g.looks.v2"))
  if([0,1,2].includes(state?.look)&&Array.isArray(state.colors)&&state.colors.length===(stored?3:2)&&
    state.colors.every(v=>Array.isArray(v)&&valid([...v,state.bag]))){
   if(stored)index=state.look
   state.colors.forEach((v,i)=>memory[i]=v.slice());a[3]=state.bag
  }
 }catch{}
 a=[...memory[index],a[3]]
 inventory.state.active=a[3]
 const bg=load('modules/characters/clothing/room.webp'),book=load('__BOOK__'),parts=load('__PARTS__')
 const ready=Promise.all([sheet,room,bg,book,parts,atlas01,hd01,tabs,three,coat,field,...bags].map(i=>i.decode())).then(()=>{
  looks.push(writer00Art(sheet,room,bags,canvas),rivet01Art(atlas01,hd01,bags,canvas),militaryArt(field,coat,bags,canvas))
  for(const look of looks)painters.push(writer06G(q,bg,look,canvas,Path2D))
  art=looks[index];portrait=painters[index]
 })
 function select(id){
  if(id===index||!looks[id])return
  index=id;art=looks[id];portrait=painters[id]
  set([...memory[id],a[3]])
 }
 function set(b){
  if(!valid(b))return
  a=b.slice();inventory.state.active=a[3];dirty=true;stamp++
  memory[index]=a.slice(0,3)
  try{localStorage.setItem(keyName,JSON.stringify({look:index,colors:memory,bag:a[3]}))}catch{}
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
  keys={};pointer85=null;dirty=true
 }
 function close(){gesture=null;view.style.display='none';shop85=false;scene04.invalidate();warmUp()}
 function key(k){if(k==='0'||k==='1'||k==='2')select(+k);else if(k==='Escape'||k==='Enter')close();else if(k==='ArrowLeft')step(-1);else if(k==='ArrowRight')step(1);else if(k==='ArrowUp')bag(-1);else if(k==='ArrowDown')bag(1)}
 function frame(d,f){
  const n=d*4+f
  if(current[n]!==stamp){
   frames[n]=art.pose(a,d,f,frames[n]);current[n]=stamp
  }
  return frames[n]
 }
 function warmUp(){
  if(!window.requestIdleCallback||shop85)return
  let i=0;const generation=stamp
  function next(){
   if(stamp!==generation||shop85||document.hidden)return
   frame(i%8,i>>3);if(++i<32)window.requestIdleCallback(next)
  }
  window.requestIdleCallback(next)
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
 return {open,close,paint,key,down,up,ready,warmUp,fitting:true,draw,get look(){return index},get selection(){return a.slice()}}
}
