function mountClothing(inventory){
 const keyName='fatlife.writer00.preview1'
 const sheet=load('modules/characters/writer-e/02/poses.webp'),room=load('__ROOM__')
 const bags=[0,1,2].map(n=>load('modules/characters/clothing/bag'+n+'.webp'))
 let art,a=[0,0,0,0],dirty=true,handlers=[],stamp=0
 const frames=[],current=[],hd=canvas(650,801),view=canvas(1920,1080),q=view.getContext('2d')
 Object.assign(view.style,{position:'absolute',inset:'0',pointerEvents:'none',zIndex:4,display:'none'})
 document.querySelector('main').append(view)
 view.addEventListener('contextrestored',()=>dirty=true)
 window.addEventListener('pageshow',()=>dirty=true)
 const valid=b=>Array.isArray(b)&&b.length===4&&b.every((v,i)=>Number.isInteger(v)&&v>=0&&v<(i===3?3:4))
 try{const b=JSON.parse(localStorage.getItem(keyName));if(valid(b))a=b}catch{}
 inventory.state.active=a[3]
 const ready=Promise.all([sheet,room,...bags].map(i=>i.decode())).then(()=>{art=writer00Art(sheet,room,bags,canvas)})
 function set(b){
  if(!valid(b))return
  a=b.slice();inventory.state.active=a[3];dirty=true;stamp++
  try{localStorage.setItem(keyName,JSON.stringify(a))}catch{}
 }
 function number(){return a[3]*64+a[0]*16+a[1]*4+a[2]}
 function step(delta){const n=(number()+delta+192)%192;set([n>>4&3,n>>2&3,n&3,n>>6])}
 function open(){
  shop85='clothing';radio.open=radio.eject=pouch.open=pouch.caps=false
  keys={};pointer85=null;dirty=true
 }
 function close(){view.style.display='none';shop85=false;scene04.invalidate();warmUp()}
 function key(k){if(k==='Escape'||k==='Enter')close();else if(k==='ArrowLeft')step(-1);else if(k==='ArrowRight')step(1)}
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
 const cream='#fff4df',ink='#14191c',accent='#ffb654',well='#293238',muted='#bcc3c3'
 const inks=[['#b44339','#e1a436','#364776','#f8e1c3'],['#dc6828','#777333','#882333','#282327'],['#706f88','#b1bfd5','#534957','#c4986e']]
 function rect(x,y,w,h,c){q.fillStyle=c;q.fillRect(x,y,w,h)}
 function text(s,x,y,size,c=cream,align='left',max=440){
  q.font='bold '+size+'px Helvetica, "Helvetica Neue", Arial, "Liberation Sans", sans-serif'
  q.fillStyle=c;q.textAlign=align;q.textBaseline='middle';q.fillText(s,x,y,max)
 }
 function button(x,y,w,h,fn,selected=false){
  rect(x,y,w,h,selected?accent:well)
  if(selected)rect(x+2,y+2,w-4,h-4,'#42362b')
  handlers.push({x,y,w,h,fn})
 }
 function paint(){
  if(!dirty){taps.push(...handlers);return}
  q.setTransform(2,0,0,2,0,0);q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high'
  handlers=[];rect(0,0,960,540,ink)
  q.drawImage(art.portrait(a,hd),0,0,438,540)
  text('WRITER 00',462,37,24)
  text(String(number()+1).padStart(3,'0')+' / 192',832,37,16,accent,'center')
  for(const [x,delta] of [[728,-1],[893,1]]){
   button(x,14,44,44,()=>step(delta));text(delta===1?'›':'‹',x+22,35,30,cream,'center')
  }
  const names=['Originale','Oliva','Bordeaux','Nero','Mix 1','Mix 2']
  art.presets.forEach((v,i)=>{
   const x=462+i*80,on=v.every((z,j)=>a[j]===z)
   button(x,72,75,43,()=>set([...v,a[3]]),on)
   text(names[i],x+37.5,94,14,on?accent:cream,'center',69)
  })
  for(let j=0;j<4;j++){
   const y=129+j*76
   text(['CAPPELLINO','BOMBER','JEANS','BORSONE'][j],462,y+8,12,muted)
   art.labels[j].forEach((label,i)=>{
    const bag=j===3,x=462+i*(bag?160:120),w=bag?155:115,on=a[j]===i
    button(x,y+21,w,bag?75:44,()=>{const b=a.slice();b[j]=i;set(b)},on)
    if(bag){
     q.drawImage(bags[i],x-16,y+25,101,66)
     text(label,x+112,y+59,15,on?accent:cream,'center',78)
    }else{
     rect(x+10,y+32,22,22,'#ffffff6b');rect(x+11,y+33,20,20,inks[j][i])
     text(label,x+39,y+44,15,on?accent:cream,'left',71)
    }
   })
  }
  button(462,468,475,53,close);rect(462,468,475,53,accent)
  text('Prova in strada',699,495,19,ink,'center')
  view.style.display='block';dirty=false;taps.push(...handlers)
 }
 return {open,close,paint,key,ready,warmUp,fitting:true,draw,get selection(){return a.slice()}}
}
