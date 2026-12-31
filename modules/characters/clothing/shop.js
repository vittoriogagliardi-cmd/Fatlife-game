// Clothing • mounted in the shared 960x540 touch layer.
function mountClothing(inventory){
 const original=load(fl08Art1[8]),model=flCloset,motion=createMotion(original),root='modules/characters/clothing/'
 const images=['a','b','c','d','e','bags','room'].map(n=>load(root+n+'.webp'))
 const ready=Promise.all([...images,original].map(i=>i.decode()))
 const tailor=makeTailor(images)
 const ink='#11181c',gold='#ffba51',cream='#fff4de'
 const fitting=new URLSearchParams(location.search).get('clothing')==='test'
 let walking=false,since=0,dirty=true,handlers=[],warm=0
 function warmUp(){
  const stamp=++warm,a=model.state.wear.slice()
  let at=0
  function one(){
   if(stamp!==warm||document.hidden)return
   motion.pose(a,at%8,Math.floor(at/8))
   if(++at<40)schedule()
  }
  function schedule(){if(window.requestIdleCallback)window.requestIdleCallback(one,{timeout:350});else setTimeout(one,85)}
  schedule()
 }
 function open(){
  model.reset();model.show(2);if(model.trial[2]===3)model.move(-model.page);walking=false;dirty=true
  shop85='clothing';radio.open=radio.eject=pouch.open=pouch.caps=false
  keys={};pointer85=null
 }
 function close(){model.reset();shop85=false;walking=false;scene04.invalidate()}
 function restore(v){model.restore(v,inventory.state)}
 function confirm(){
  if(fitting){
   model.state.wear=model.trial.slice()
   inventory.state.active=model.trial[5]
  }else{
   if(!model.checkout(data,inventory.state))return
   remember85()
  }
  warmUp();close()
 }
 function print(s,x,y,size,color=cream,w=500){
  g.font='bold '+size+'px Helvetica, "Helvetica Neue", Arial, "Liberation Sans", sans-serif'
  g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;g.fillText(s,x,y,w)
 }
 function hit(x,y,w,h,fn){handlers.push({x,y,w,h,fn:()=>{dirty=true;fn()}})}
 function button(x,y,w,h,s,fn,bg=ink,color=cream,size=16){
  box(x,y,w,h,bg);print(s,x+w/2,y+h/2+1,size,color,w-8)
  if(fn)hit(x,y,w,h,fn)
 }
 function change(n){model.show(n);dirty=true}
 function toggle(){walking=!walking;since=time;dirty=true}
 function key(k){
  if(k==='Escape')close()
  else if(k==='ArrowLeft'||k==='ArrowRight')change(model.category+(k==='ArrowLeft'?-1:1))
  else if(k==='ArrowDown'||k==='ArrowUp')model.move(k==='ArrowDown'?1:-1)
  else if(['1','2','3'].includes(k))model.choose(model.page*3+Number(k)-1)
  else if(k===' ')toggle()
  dirty=true
 }
 const clips=[[140,9,208,160],[143,144,190,255],[73,142,295,325],[120,402,209,294],[100,648,268,140],[20,395,223,242],[0,0,400,790]]
 function paint(){
  if(!dirty&&!walking){taps.push(...handlers);return}
  dirty=false;handlers=[]
  const a=model.trial,j=model.category,look=j===6
  const cost=model.price(a),low=!fitting&&cost>data.cash
  const changed=a.some((n,k)=>n!==model.state.wear[k])
  const list=look?model.names:model.groups[j].items,count=Math.ceil(list.length/3)
  g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
  g.drawImage(images[6],0,0,960,540)
  button(24,22,92,44,'‹   Esci',close)
  button(848,22,88,44,fitting?'PROVA':'$'+data.cash,null,ink,gold,19)
  const shadow=g.createRadialGradient(0,0,0,0,0,1)
  shadow.addColorStop(0,'#1c1020ce');shadow.addColorStop(1,'#1c102000')
  g.save();g.translate(317,448);g.scale(94,13);g.fillStyle=shadow;g.fillRect(-1,-1,2,2);g.restore()
  if(walking){
   const elapsed=time-since,d=(1+Math.floor(elapsed/1.2))%8,f=1+Math.floor(elapsed*6.66)%4
   g.imageSmoothingEnabled=false
   g.drawImage(motion.pose(a,d,f),135,76,360,405);g.imageSmoothingEnabled=true
   hit(155,63,324,407,toggle)
  }else{
   g.drawImage(tailor.model(a),205,66,200,395)

   const pick=(x,y,w,h,k)=>hit(x,y,w,h,()=>change(k))
   pick(260,65,136,82,0);pick(206,289,107,82,5)
   pick(315,152,37,106,1);pick(224,147,178,132,2)
   pick(243,279,154,121,3);pick(241,400,164,64,4)
  }
  button(174,478,130,41,'Completi',()=>change(6),look?gold:ink,look?ink:cream)
  button(309,478,148,41,walking?'Camerino':'In movimento',toggle,walking?gold:ink,walking?ink:cream)
  box(524,115,390,339,'#10171bf5')
  button(536,123,48,44,'‹',()=>change(j-1),'#0000',gold,34)
  button(854,123,48,44,'›',()=>change(j+1),'#0000',gold,34)
  print(look?'Completi':model.groups[j].name,719,145,22)
  for(let k=0;k<3;k++){
   const i=model.page*3+k,x=540+122*k
   if(i>=list.length)break
   const b=model.candidate(j,i),selected=model.selected()===i
   const active=look?model.index(model.state.wear)===i:model.state.wear[j]===i
   const amount=look?model.price(b):model.state.owned[j].includes(i)?0:model.groups[j].price
   box(x,173,114,155,selected?gold:'#263035');box(x+2,175,110,151,'#263035')
   const [u,v,w,h]=clips[j],z=Math.min(108/w,100/h)
   g.drawImage(tailor.model(b),u,v,w,h,x+57-w*z/2,227-h*z/2,w*z,h*z)
   print((look?String(i).padStart(2,'0')+'  ':'')+list[i],x+57,291,15,selected?gold:cream,104)
   print(active?'In uso':fitting?'Prova':amount?'$'+amount:'Tuo',x+57,313,13,'#c7c7c1')
   hit(x,173,114,155,()=>model.choose(i))
  }
  if(count>1){
   button(540,332,82,48,'‹',()=>model.move(-1),'#0000',cream,26)
   button(816,332,82,48,'›',()=>model.move(1),'#0000',cream,26)
   for(let k=0;k<count;k++){
    const x=719+(k-(count-1)/2)*28
    dot02(x,356,model.page===k?5:3,model.page===k?gold:'#879294')
    hit(x-14,333,28,46,()=>model.move(k-model.page))
   }
  }else print('Stesso inventario',719,356,14,'#c7c7c1')
  button(540,385,51,51,'',()=>{model.reset();model.show(j)},'#344046',cream,29)
  g.strokeStyle=cream;g.lineWidth=2.3;g.beginPath();g.arc(566,411,10,Math.PI*1.14,Math.PI*2.7);g.stroke()
  g.beginPath();g.moveTo(555,399);g.lineTo(555,409);g.lineTo(565,409);g.stroke()
  const label=!changed?'In uso':fitting?'Prova in strada':low?'Saldo insufficiente · $'+cost:cost?'Acquista e usa · $'+cost:'Indossa'
  button(600,385,298,51,label,changed&&!low?confirm:null,changed&&!low?gold:'#344046',changed&&!low?ink:cream,17)
  g.restore();taps.push(...handlers)
 }
 return {open,close,paint,key,ready,restore,warmUp,fitting,draw(g,h){motion.draw(g,h,model.state.wear)}}
}
