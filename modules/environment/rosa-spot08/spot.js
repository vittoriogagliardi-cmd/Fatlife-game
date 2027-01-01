// Rosa's V2 (v5-0). Wall extents in the 2× studies relative to the shop corner.
// Negative X runs along the front and positive X along the alley.
const rosa08=(()=>{
 const defs=[
  ['a',-1220,136,210,196,[232,115,560,343],[[5.87,-21.03]]],
  ['b',-304,42,292,262,[190,28,724,404],[[12.85,-20.79]]],
  ['c',12,43,203,261,[265,23,442,409],[[14.87,-22.87]]],
  ['d',257,43,593,261,[16,28,926,426],[[14.78,-24.72],[14.85,-26.28],[14.84,-27.9]]]
 ]
 const surfaces=defs.map(([id,x,y,w,h,rect,stops])=>{
  const slope=x<0?.5:-.5
  const face={x:3456+.75*x,y:-639+.75*(y+slope*x),w:.75*w,h:.75*h}
  const editor={x:rect[0],y:rect[1],w:rect[2],h:rect[3]}
  const wall=createPaintSpot({
   key:'fatlife.test.play08.rosa.08.'+id,background:'modules/environment/rosa-spot08/'+id+'.webp',
   editor,face,slope,regions:[[0,0,editor.w,editor.h]],
   holes:id==='a'?[[357,290,451,343]]:[],
   cm:{x:0,y:0,w:Math.round(w*1.35),h:Math.round(h*.94)}
  })
  // Only D needs linked details. C has the same slope but just one view.
  return Object.assign(spotViews(wall,id,id==='d',face,stops,id.toUpperCase()),{slope})
 })
 const overlay=paintGroup(surfaces)
 function target(u,v){
  for(const t of surfaces)if(t.hit(u,v)){
   const z=t.side?Math.floor(3*(u-t.face.x)/t.face.w):0
   return 'rosa'+t.id+z
  }
 }
 function nearest(x,y){
  let best=1.5,job
  for(const t of surfaces)t.stops.forEach(([a,b],n)=>{
   const d=Math.hypot(x-a,y-b)
   if(d<best){job='rosa'+t.id+n;best=d}
  })
  return job
 }
 function lookup(job){
  if(!/^rosa[a-d][0-2]$/.test(job))return
  const t=surfaces.find(t=>t.id===job[4]),z=Number(job[5])
  if(t.stops[z])return {t,z}
 }
 return {ready:Promise.all(surfaces.map(t=>t.ready)),surfaces,overlay,target,nearest,lookup}
})()
