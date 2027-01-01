// Ramos Auto V1.1 · v7-0. Convert the approved 3200 × 2100 study to map coordinates.
const ramos05=(()=>{
 const map=(x,y)=>[(x+3887.36)*.75,(y+228.96)*.75]
 const defs=[
  ['a',438,853.5,522,163,[57,38,907,430],[[386,359,532,430]],[[28.86,-6.48]],'BRAKES'],
  ['b',2087,1464,802,285,[78,8,939,463],[[732,54,888,243]],[[39.96,-8.72],[39.96,-10.82],[39.96,-12.91]],'B'],
  ['c',1154,134,864,272,[34,34,952,413],[],[[32.64,-6.68]],'RAMOS AUTO']
 ]
 const surfaces=defs.map(([id,left,top,width,height,[x,y,w,h],holes,stops,label])=>{
  const [u,v]=map(left,top),side=id==='b',face={x:u,y:v,w:width*.75,h:height*.75}
  const wall=createPaintSpot({
   key:'fatlife.test.play08.ramos.05.'+id,background:'modules/environment/ramos-spot05/'+id+'.webp',
   editor:{x,y,w,h},face,holes,slope:side?-.5:.5,regions:[[0,0,w,h]],
   cm:{x:0,y:0,w:Math.round(width*1.35),h:Math.round(height*.94)}
  })
  const t=spotViews(wall,id,side,face,stops,label)
  if(id==='c'){
   // Keep round shapes round on the unskewed paper of the 864 × 272 panel.
   const k=.9375,sy=k*w*height/(h*width),top=270-sy*256
   t.point=(px,py)=>[px/k,(py-top)/sy]
   t.paint=(g,ink,btn,text,box,bar)=>{
    box(0,0,960,540,'#161318')
    g.save();g.translate(0,top);g.scale(k,sy)
    g.drawImage(t.art,0,0);g.globalAlpha=.91;g.drawImage(ink,x,y);g.restore()
    bar();text(label,480,-22,17,'#ffce31')
   }
  }
  return t
 })
 const sign=surfaces[2]
 function target(u,v){
  for(const t of surfaces)if(t.hit(u,v)){
   const z=t.side?Math.floor(3*(u-t.face.x)/t.face.w):0
   return 'ramos'+t.id+z
  }
  // The door is also accessible when the billboard is above the viewport.
  const [a,b]=map(1115,1193),[lx,ly]=map(955,431)
  if(u>=a&&u<a+94&&v>b+(u-a)*.5&&v<b+(u-a)*.5+138)return 'ramosc0'
  if(u>=lx&&u<lx+61&&v>ly&&v<ly+224)return 'ramosc0'
 }
 function lookup(job){
  if(!/^ramos[abc][0-2]$/.test(job))return
  const t=surfaces.find(t=>t.id===job[5]),z=Number(job[6])
  if(t.stops[z])return {t,z}
 }
 function nearest(x,y){
  let best=1.6,job
  for(const t of surfaces)t.stops.forEach(([a,b],n)=>{
   const d=Math.hypot(x-a,y-b)
   if(d<best){job='ramos'+t.id+n;best=d}
  })
  return job
 }

 // The ground avatar stays anchored at the office while the roof path owns
 // the camera and writer pose. The same keyframes run backwards to return.
 // Seconds, screen-space feet in the 2× study, opacity, motion into this point.
 const path=[
  [0,1146,1432,1,'door'],[.32,1170,1401,0,'door'],
  [1.32,2250,1177,0,'inside'],[1.68,2228,1190,1,'hatch'],
  [2.26,2039,1285,1,'walk'],[5.46,981,756,1,'walk'],
  [5.66,994,732,1,'walk'],[6.91,994,467,1,'ladder'],
  [7.21,1055,437,1,'walk'],[8.76,1567,693,1,'walk']
 ]
 const end=path.at(-1)[0]
 let phase='',at=0,dwell=0,pose=null
 function sample(){
  let i=1
  while(i<path.length-1&&at>path[i][0])i++
  const [start,x,y,a]=path[i-1],[stop,r,b,k,motion]=path[i]
  let f=(at-start)/(stop-start)
  if(motion==='inside'||motion==='ladder')f=f*f*(3-2*f)
  const [u,v]=map(x+(r-x)*f,y+(b-y)*f)
  const dir=motion==='ladder'?6:r>x?(b>y?1:7):(b>y?3:5)
  pose={u,v,alpha:a+(k-a)*f,ladder:motion==='ladder',moving:phase==='up'||phase==='down',
    dir:phase==='down'&&motion!=='ladder'?(dir+4)%8:dir}
 }
 function begin(direct=false){
  phase=direct?'edit':'up';at=direct?end:0;dwell=0;sample()
 }
 function leave(){if(phase==='edit'){phase='view';dwell=1.8;sample()}}
 function reset(){phase='';at=0;pose=null}
 function reverse(){if(phase&&phase!=='edit'){phase='down';sample()}}
 function tick(dt){
  if(!phase||phase==='edit')return
  if(phase==='view'){
   dwell-=dt
   if(dwell<=0)reverse()
   return
  }
  if(phase==='up'){
   at=Math.min(end,at+dt)
   if(at>=end){phase='edit';sample();return 'paint'}
  }else if(phase==='down'){
   at=Math.max(0,at-dt)
   if(at<=0){reset();return 'street'}
  }
  sample()
 }
 return {ready:Promise.all(surfaces.map(t=>t.ready)),surfaces,overlay:paintGroup(surfaces),
  target,lookup,nearest,sign,begin,leave,reverse,tick,reset,get pose(){return pose},get phase(){return phase}}
})()
