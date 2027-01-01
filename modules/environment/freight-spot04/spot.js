// Shared 1024 × 512 artwork, sectional editor and multi-surface projection.
function spotViews(wall,id,side,face,stops,label){
  const {editor}=wall
  let zone=3,bottom=false
  function choose(z){zone=side?z:3;bottom=false}
  function view(){
   if(zone===3)return [0,30,.9375]
   const mid=editor.x+editor.w*(zone+.5)/3
   return [Math.max(960-2048,Math.min(0,480-2*mid)),bottom?-484:0,2]
  }
  function point(x,y){
   const [u,v,k]=view()
   return [(x-u)/k,(y-v)/k]
  }
  function paint(g,art,btn,text,box,bar){
   const [u,v,k]=view()
   box(0,0,960,540,'#161318')
   g.save();g.translate(u,v);g.scale(k,k);g.drawImage(wall.art,0,0)
   g.globalAlpha=.91;g.drawImage(art,editor.x,editor.y);g.restore()
   bar()
   text(label,side?221:480,-22,17,'#ffce31')
   if(!side)return
   const option=(x,w,label,hot,fn)=>{
    if(hot)box(x+6,-4,w-12,4,'#ffce31')
    text(label,x+w/2,-22,16,hot?'#ffce31':'#f2e7d5');btn(x,-44,w,44,fn)
   }
   for(let j=0;j<4;j++)option(265+j*65,j===3?92:65,['1','2','3','Tutta'][j],zone===j,()=>choose(j))
   if(zone!==3){
    option(585,75,'Alto',!bottom,()=>bottom=false)
    option(660,75,'Basso',bottom,()=>bottom=true)
   }
  }
  return Object.assign(wall,{id,side,face,choose,current:()=>zone,stops,point,paint,boardSize:[1024,512]})
}
 function paintGroup(tiles){
  const x=Math.min(...tiles.map(t=>t.box.x)),y=Math.min(...tiles.map(t=>t.box.y))
  const w=Math.max(...tiles.map(t=>t.box.x+t.box.w))-x,h=Math.max(...tiles.map(t=>t.box.y+t.box.h))-y
  let previous=[],token=null
  return {box:{x,y,w,h},get saved(){
   if(tiles.some((t,i)=>t.saved!==previous[i])){
    previous=tiles.map(t=>t.saved);token=previous.some(Boolean)?{}:null
   }
   return token
  },project(node,o,make){
   const g=node.getContext('2d'),sx=node.width/w,sy=node.height/h
   g.clearRect(0,0,node.width,node.height)
   for(const t of tiles)if(t.saved){
    const b=t.box,tmp=make(Math.round(b.w*sx),Math.round(b.h*sy))
    t.project(tmp,o,make)
    g.drawImage(tmp,(b.x-x)*sx,(b.y-y)*sy,b.w*sx,b.h*sy)
   }
  }}
 }

// Freight Yard V1. Left upper corner and projected extents in the 2× studies.
// Keep the camera offset out of the stored ink, including Storage's 32px overscan.
const freight04=(()=>{
 const defs=[
  ['a',137,240.5,229,130,[[55.31,1.08]]],
  ['b',817,580.5,230,130,[[60.61,1.24]]],
  ['c',1199,541.5,478,250,[[62.78,-1.34],[62.78,-2.58],[63.24,-3.84]]],
  ['d',161,408.5,210,155,[[55.22,-7.29]]],
  ['e',801,728.5,209,155,[[60.22,-7.29]]],
  ['f',1478,846,616,235,[[64.86,-9.5],[64.86,-11.12],[64.86,-12.7]]]
 ]
 const surfaces=defs.map(([id,x,y,w,h,stops],i)=>{
  const rear=i>=3,side=stops.length===3
  const face={x:(x+(rear?7826:6827.52))*.75,y:(y+(rear?2297.2:3085.96))*.75,w:w*.75,h:h*.75}
  const editor=side?{x:74,y:rear?49:37,w:874,h:rear?384:398}:{x:110,y:96,w:804,h:352}
  const holes=side?(rear?[]:[[420,0,814,133]]):[[352,324,452,352]]
  const wall=createPaintSpot({
   key:'fatlife.test.play08.freight.04.'+id,background:'modules/environment/freight-spot04/'+id+'.webp',
   editor,face,holes,slope:side?-.5:.5,regions:[[0,0,editor.w,editor.h]],
   cm:{x:0,y:0,w:Math.round(w*1.35),h:Math.round(h*.94)}
  })
  return spotViews(wall,id,side,face,stops,['01','03','C','04','06','F'][i])
 })
 // Each building has a single retained overlay. Redraw it on save or HD swap only.
 const overlays=[paintGroup(surfaces.slice(3)),paintGroup(surfaces.slice(0,3))]
 function target(u,v){
  for(const t of surfaces)if(t.hit(u,v)){
   const z=t.side?Math.floor(3*(u-t.face.x)/t.face.w):0
   return 'yard'+t.id+z
  }
 }
 function nearest(x,y){
  let best=1.5,job
  for(const t of surfaces)t.stops.forEach(([a,b],n)=>{
   const d=Math.hypot(x-a,y-b)
   if(d<best){job='yard'+t.id+n;best=d}
  })
  return job
 }
 function lookup(job){
  if(!/^yard[a-f][0-2]$/.test(job))return
  const t=surfaces.find(t=>t.id===job[4]),z=Number(job[5])
  if(t.stops[z])return {t,z}
 }
 return {ready:Promise.all(surfaces.map(t=>t.ready)),surfaces,overlays,target,nearest,lookup}
})()
