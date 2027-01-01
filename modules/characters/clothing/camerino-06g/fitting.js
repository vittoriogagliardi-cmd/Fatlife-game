function mountClothing(inventory){
 const keyName='fatlife.writer00.06g.v1'
 const sheet=load('modules/characters/writer-e/02/poses.webp'),room=load('__ROOM__')
 const bags=[0,1,2].map(n=>load('modules/characters/clothing/bag'+n+'.webp'))
 let art,a=[0,0,0,0],dirty=true,gesture=null,portrait,stamp=0
 const frames=[],current=[],view=canvas(1920,1080),q=view.getContext('2d')
 Object.assign(view.style,{position:'absolute',inset:'0',pointerEvents:'none',zIndex:4,display:'none'})
 document.querySelector('main').append(view)
 view.addEventListener('contextrestored',()=>dirty=true)
 window.addEventListener('pageshow',()=>dirty=true)
 const valid=b=>Array.isArray(b)&&b.length===4&&b.every((v,i)=>Number.isInteger(v)&&v>=0&&v<(i===3?3:4))
 try{const b=JSON.parse(localStorage.getItem(keyName));if(valid(b))a=b}catch{}
 inventory.state.active=a[3]
 const bg=load('modules/characters/clothing/room.webp'),book=load('__BOOK__'),parts=load('__PARTS__')
 const ready=Promise.all([sheet,room,bg,book,parts,...bags].map(i=>i.decode())).then(()=>{art=writer00Art(sheet,room,bags,canvas);portrait=writer06G(q,bg,art,canvas,Path2D)})
 function set(b){
  if(!valid(b))return
  a=b.slice();inventory.state.active=a[3];dirty=true;stamp++
  try{localStorage.setItem(keyName,JSON.stringify(a))}catch{}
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
 function key(k){if(k==='Escape'||k==='Enter')close();else if(k==='ArrowLeft')step(-1);else if(k==='ArrowRight')step(1);else if(k==='ArrowUp')bag(-1);else if(k==='ArrowDown')bag(1)}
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
  if(outside(x,y)){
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
  q.shadowColor='#100818c0';q.shadowBlur=14;q.shadowOffsetY=10
  q.drawImage(book,ox*2,oy*2,896,572)
  q.restore()
  q.save();q.imageSmoothingEnabled=false;q.translate(ox,oy)
  function piece(s,t,w,h,x,y){q.drawImage(parts,s,t,w,h,x,y,w,h)}
  const p=preset()
  if(p!==0)piece(0,28*(p===-1?5:p-1),89,28,85,19)
  rows.forEach((y,i)=>{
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
 return {open,close,paint,key,down,up,ready,warmUp,fitting:true,draw,get selection(){return a.slice()}}
}
