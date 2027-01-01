// Leon’s Barber Shop (v6-0). Two narrow tiled panels in the 2× frame,
// below the window trim and above the sidewalk, on either side of 742.
const leon17=(()=>{
 const defs=[
  ['a',69,254,331,365,[9,288,1005,213],[26.21,-21.02]],
  ['b',395,603,331,365,[9,288,1005,213],[28.96,-21.02]]
 ]
 const surfaces=defs.map(([id,l,r,top,bottom,[x,y,w,h],stop])=>{
  const slope=.5
  const face={x:(1055+l+4960.96)*.75,y:(449+top+slope*l-627.28)*.75,
   w:(r-l)*.75,h:(bottom-top)*.75}
  const wall=createPaintSpot({
   key:'fatlife.test.play08.leon.17.'+id,background:'modules/environment/leon-spot17/'+id+'.webp',
   editor:{x,y,w,h},face,slope,regions:[[0,0,w,h]],
   cm:{x:0,y:0,w:Math.round((r-l)*1.35),h:Math.round((bottom-top)*.94)}
  })
  return Object.assign(spotViews(wall,id,false,face,[stop],id.toUpperCase()),{slope})
 })
 const overlay=paintGroup(surfaces)
 function target(u,v){return surfaces.find(t=>t.hit(u,v))}
 function lookup(job){
  if(/^leon[ab]$/.test(job))return surfaces.find(t=>t.id===job[4])
 }
 function nearest(x,y){
  let best=1.5,job
  for(const t of surfaces){
   const [a,b]=t.stops[0],distance=Math.hypot(x-a,y-b)
   if(distance<best){best=distance;job='leon'+t.id}
  }
  return job
 }
 return {ready:Promise.all(surfaces.map(t=>t.ready)),surfaces,overlay,target,lookup,nearest}
})()
