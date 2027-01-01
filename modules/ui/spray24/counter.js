// FAT LIFE · Big Sal’s · 06 approvato
const spray24 = (()=>{
 const initial=[1501,1602,7745,3107,7765,2110,7722,7738]
 const items=[
  {"id":0,"number":1501,"name":"Glossy White","brand":"Krylon","hex":"#FCFBF6"},
  {"id":1,"number":1602,"name":"Flat Black","brand":"Krylon","hex":"#19181C"},
  {"id":2,"number":2110,"name":"Hot Pink","brand":"Krylon","hex":"#FB6686"},
  {"id":3,"number":3105,"name":"Glowing Cerise","brand":"Krylon","hex":"#F5099F"},
  {"id":4,"number":1929,"name":"Plum","brand":"Krylon","hex":"#85204D"},
  {"id":5,"number":1924,"name":"Icy Grape","brand":"Krylon","hex":"#71417E"},
  {"id":6,"number":1901,"name":"Regal Blue","brand":"Krylon","hex":"#152361"},
  {"id":7,"number":3107,"name":"Glowing Blue","brand":"Krylon","hex":"#2158E5"},
  {"id":8,"number":2008,"name":"Aqua-Turquoise","brand":"Krylon","hex":"#3EACAF"},
  {"id":9,"number":2002,"name":"Pastel Aqua","brand":"Krylon","hex":"#ABE2CE"},
  {"id":10,"number":3106,"name":"Glowing Green","brand":"Krylon","hex":"#18D987"},
  {"id":11,"number":2011,"name":"Jungle Green","brand":"Krylon","hex":"#81B720"},
  {"id":12,"number":7745,"name":"Sunset Yellow","brand":"Rust-Oleum","hex":"#FAB436"},
  {"id":13,"number":7756,"name":"Mandarin Orange","brand":"Rust-Oleum","hex":"#E85D2C"},
  {"id":14,"number":7765,"name":"Regal Red","brand":"Rust-Oleum","hex":"#AF151C"},
  {"id":15,"number":7722,"name":"Harbor Blue","brand":"Rust-Oleum","hex":"#97D6EF"},
  {"id":16,"number":7738,"name":"Hunter Green","brand":"Rust-Oleum","hex":"#1C3A26"},
  {"id":17,"number":7734,"name":"Avocado","brand":"Rust-Oleum","hex":"#777F4E"},
  {"id":18,"number":7770,"name":"Almond","brand":"Rust-Oleum","hex":"#DEC8A0"},
  {"id":19,"number":7775,"name":"Leather Brown","brand":"Rust-Oleum","hex":"#523729"},
  {"id":20,"number":7786,"name":"Smoke Gray","brand":"Rust-Oleum","hex":"#777C7F"},
  {"id":21,"number":7715,"name":"Silver Metallic","brand":"Rust-Oleum","hex":"#B3B7BE"},
  {"id":22,"number":7710,"name":"Gold Metallic","brand":"Rust-Oleum","hex":"#B49448"},
  {"id":23,"number":7714,"name":"Copper Metallic","brand":"Rust-Oleum","hex":"#AD6446"}
 ]
 const byNumber=new Map(items.map(item=>[item.number,item]))
 // Saves with three columns retain the position of each existing can and the active ink.
 function valid(codes,n){
  return Array.isArray(codes)&&codes.length===n&&(n===8||new Set(codes).size===n)&&codes.every(k=>byNumber.has(k))
 }
 function restore(codes){
  if(valid(codes,8))return codes.slice()
  if(!valid(codes,6))return initial.slice()
  const blue=[3107,1901,2008,2002,7722].find(k=>!codes.includes(k))
  const green=[7738,7734,2011,3106].find(k=>!codes.includes(k))
  const used=new Set([...codes,blue,green])
  function extra(k){
   if(k)return k
   const other=items.find(i=>!used.has(i.number)).number
   used.add(other);return other
  }
  return [...codes.slice(0,3),extra(blue),...codes.slice(3),extra(green)]
 }
 function restoreHue(saved){
  const n=saved?.hue
  if(!Number.isInteger(n)||n<0)return 5
  if(valid(saved?.sprayCodes,8))return n<8?n:5
  return n<6?n+(n>=3?1:0):5
 }
 const start=332,step=64,closeAction=32
 function shop(canvas,front,top,back,bag,change,exit,kit){
  let g=canvas.getContext('2d')
  const cream='#fff1ca',black='#170f12',gold='#ffd050'
  let selected=0,armed=false,gesture=null,dirty=true
  function fill(x,y,w,h,t){g.fillStyle=t;g.fillRect(x,y,w,h)}
  function oval(x,y,w,h,t){g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fillStyle=t;g.fill()}
  function can(i,x,y,w){
   g.drawImage(front,i%6*276,Math.floor(i/6)*828,276,828,x-w/2,y-w*3,w,w*3)
  }
  const left=298,pitch=43
  const shelves=[{top:165,bottom:293,rail:275,index:0},{top:318,bottom:448,rail:431,index:12}]
  // Four independent galvanized wire pockets for markers.
  const rackX=18,rackY=337,rackW=256,rackH=172
  const mx=i=>rackX+rackW*(165+255*i)/1100
  let last=0
  const level=i=>kit.levels?.[i]??1
  const carried=n=>bag.findIndex((code,j)=>code===n&&level(j)>0)
  function corners(x,y,w,h,t){
   g.save();g.strokeStyle=gold;g.lineWidth=1.8
   for(const a of [-1,1])for(const b of [-1,1]){
    let u=x+a*w/2,v=y+b*h/2
    g.beginPath();g.moveTo(u-a*t,v);g.lineTo(u,v);g.lineTo(u,v-b*t);g.stroke()
   }
   g.restore()
  }
  function rack(){
   const k=kit.current().marker
   oval(146,505,133,10,'#170b08b0')
   fill(25,346,242,141,'#100d10a2')
   g.drawImage(kit.stand,40,107,1108,733,rackX,rackY,rackW,rackH)
   for(let i=0;i<4;i++){
    const x=mx(i),on=i===k
    if(on){
     const glow=g.createLinearGradient(x,346,x,485)
     glow.addColorStop(0,'#ffb3221c');glow.addColorStop(1,'#ffb51870')
     fill(x-27,345,54,139,glow)
    }
    const h=[128,109,76,117][i],w=[26,38,45,34][i],y=481-h
    oval(x,481,22,3,'#0e0608')
    g.save()
    if(i===3){
     g.beginPath()
     for(const [a,b] of [[-.36,0],[.36,0],[.39,.26],[.32,.37],[.29,.50],[.5,.94],[.46,1],[-.46,1],[-.5,.94],[-.29,.5],[-.32,.37],[-.39,.26]])g.lineTo(x+a*w,y+b*h)
     g.closePath()
    }else{
     g.beginPath();g.roundRect(x-w/2,y,w,h,[3,5,10][i])
    }
    g.clip();kit.drawMarker(g,kit.markers,i,x,y+h/2,h,w+1);g.restore()
    if(on)corners(x,415,51,133,8)
   }
   // Front retaining wire in front of the product, at the same depth as the loop.
   g.drawImage(kit.stand,74,690,1033,19,rackX+34*rackW/1108,rackY+583*rackH/733,1033*rackW/1108,19*rackH/733)
  }
  // Cache the four variants of the wire marker stand.
  const props=new Map()
  function prop(key,x,y,w,h,draw){
   if(!props.has(key)){
    const c=kit.canvas(w*2,h*2),screen=g
    try{
     g=c.getContext('2d');g.scale(2,2);g.translate(-x,-y)
     g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';draw()
    }finally{g=screen}
    props.set(key,c)
   }
   g.drawImage(props.get(key),x,y,w,h)
  }
  function bench(){
   prop(kit.current().marker,6,332,276,188,rack)
   fill(290,471,527,61,'#2a100994');fill(288,469,527,60,'#140c0b')
   fill(290,471,523,56,armed?gold:'#b38954');fill(292,473,519,52,'#23332f')
   for(let j=0;j<bag.length;j++){
    const cx=start+step*j,cy=499,id=byNumber.get(bag[j]).id
    oval(cx,cy+1,25,25,'#0c0b09')
    const selectedSlot=!armed&&j===last&&level(j)>0
    oval(cx,cy,24,24,selectedSlot?gold:'#846e4b')
    sprayReserve.meter(g,cx,cy,1.06,level(j),p=>p.drawImage(top,id%6*226,Math.floor(id/6)*226,226,226,-17.35,-17.35,34.7,34.7))
    if(armed)corners(cx,cy,51,51,6)
   }
  }
  // The actual shelf wire sits in front of the cans and continues through each gap.
  function metal(shelf){
   const y=shelf.rail
   const chrome=g.createLinearGradient(0,y-2,0,y+3)
   for(const [a,col] of [[0,'#1c1514'],[.18,'#fff1c8'],[.37,'#d7c4a8'],[.58,'#816c63'],[.85,'#473733'],[1,'#140c0a']])chrome.addColorStop(a,col)
   fill(296,y+2,519,3,'#11050860')
   fill(296,y-2,519,5,chrome)
   for(let j=0;j<=12;j++){
    const x=left+j*pitch
    fill(x-1.6,y+1,3.2,shelf.bottom-y+3,'#271d1c')
    fill(x-1,y,1.9,shelf.bottom-y+3,'#91857b')
    fill(x-1.1,y,.8,shelf.bottom-y+2,'#f8e6d2')
    fill(x-1.5,y-1,3,1,'#fff7dd')
   }
  }
  function render(){
   if(!dirty)return
   dirty=false
   g.save();g.setTransform(canvas.width/960,0,0,canvas.height/540,0,0)
   g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
   g.drawImage(back,0,0,960,540)
   // Each shelf is a playable layer. Its geometry also drives pointer hit testing.
   for(const shelf of shelves){
    const y=shelf.bottom
    for(let j=0;j<12;j++){
     const i=shelf.index+j,x=left+(j+.5)*pitch
     const here=i===selected,slot=carried(items[i].number)
     const w=36.5
     if(here){
      const warm=g.createLinearGradient(x,y-118,x,y)
      warm.addColorStop(0,'#ffcb554d');warm.addColorStop(1,'#ffa00d96')
      fill(x-20,y-118,40,118,warm)
     }
     oval(x,y-1,20,2.4,'#0a0406c9')
     can(i,x,y,w)
     const chip=y+4
     fill(x-17,chip,34,8,'#261c1c')
     fill(x-16,chip+1,32,6,items[i].hex)
     if(slot>=0){
      fill(x-3,chip+1,6,6,black);fill(x-2,chip+2,4,4,cream)
     }
     if(here)corners(x,y-57.5,40,116,7)
    }
    metal(shelf)
   }
   bench()
   fill(903,13,43,43,'#130d0a');fill(905,15,39,39,'#edd5a0');fill(907,17,35,35,'#9b2516')
   g.lineWidth=3;g.strokeStyle=cream;g.beginPath();g.moveTo(916,26);g.lineTo(933,43);g.moveTo(933,26);g.lineTo(916,43);g.stroke()
   g.restore()
  }
  function show(i){
   selected=i;armed=true;dirty=true;render()
  }
  function hit(x,y){
   if(x>=897&&y<63)return closeAction
   if(x>=mx(0)-29&&x<mx(3)+29&&y>=338&&y<508)return 33+Math.min(3,Math.floor((x-mx(0)+29)/(mx(1)-mx(0))))
   if(x>=left&&x<left+12*pitch){
    for(const s of shelves)if(y>=s.top&&y<s.bottom+13)return s.index+Math.floor((x-left)/pitch)
   }
   if(y>=467&&y<=530&&x>=start-step/2&&x<start+step*(bag.length-.5))return 24+Math.floor((x-start+step/2)/step)
   return -1
  }
  function choose(action){
   if(action===closeAction){gesture=null;exit();return}
   if(action>=33&&action<37){
    kit.selectMarker(action-33)
    if(armed){armed=false;selected=level(last)>0?byNumber.get(bag[last]).id:-1}
    dirty=true;render();return
   }
   if(action<0)return
   if(action<24){show(action);return}
   const target=action-24
   // A shelf selection plus a slot always takes a fresh can, including a duplicate.
   if(armed){
    bag[target]=items[selected].number
    change(target)
   }else if(!level(target))return
   last=target;armed=false;selected=byNumber.get(bag[target]).id
   dirty=true;render()
  }
  function down(id,x,y){if(!gesture)gesture={id,action:hit(x,y)}}
  function up(id,x,y,cancel){
   if(!gesture||gesture.id!==id)return
   const a=gesture.action;gesture=null
   if(!cancel&&a===hit(x,y))choose(a)
  }
  function key(k){
   if(['q','w','e','r'].includes(k.toLowerCase()))choose(33+'qwer'.indexOf(k.toLowerCase()))
   else if(k==='Escape')choose(closeAction)
   else if(/^[1-8]$/.test(k))choose(+k+23)
   else if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(k))
    show((selected+({ArrowRight:1,ArrowLeft:23,ArrowUp:12,ArrowDown:12})[k])%24)
  }
  function open(slot){
   gesture=null;armed=false
   last=Number.isInteger(slot)&&level(slot)>0?slot:Math.max(0,bag.findIndex((_,j)=>level(j)>0))
   selected=level(last)>0?byNumber.get(bag[last]).id:-1
   dirty=true;render()
  }
  return {open,render,down,up,key,refresh(){props.clear();dirty=true;render()}}
 }
 return {items,initial,byNumber,valid,restore,restoreHue,shop}
})()
