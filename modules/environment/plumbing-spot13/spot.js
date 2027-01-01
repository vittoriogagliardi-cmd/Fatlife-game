// Bronx Plumbing Supply V1 (v0-1). The two brick spans sit under WILL CALL
// and the louver. The phone booths belong to the foreground, not the ink mask.
const plumbing13=(()=>{
 const defs=[
  // id, left, right, top, stone return, editor bounds, approach
  ['a',794,1241,263,834,[90,154,844,310],[18.88,-10.65]],
  ['b',1295,1436,262,1306,[81,161,852,311],[19.31,-12.62]]
 ]
 const surfaces=defs.map(([id,l,r,top,stone,[x,y,w,h],stop])=>{
  const slope=-.5
  const face={x:(540+l+2019.84)*.75,y:(763+top+slope*(l-768)-573.28)*.75,
   w:(r-l)*.75,h:(403-top)*.75}
  // Both stone bases step up 11 street pixels at the lower left.
  const inset=Math.round((stone-l)*w/(r-l)),rise=Math.round(11*h/(403-top))
  const wall=createPaintSpot({
   key:'fatlife.test.play08.plumbing.13.'+id,background:'modules/environment/plumbing-spot13/'+id+'.webp',
   editor:{x,y,w,h},face,slope,regions:[[0,0,w,h-rise],[inset,h-rise,w-inset,rise]],
   cm:{x:0,y:0,w:Math.round((r-l)*1.35),h:Math.round((403-top)*.94)}
  })
  return Object.assign(spotViews(wall,id,false,face,[stop],id.toUpperCase()),{slope})
 })
 const overlay=paintGroup(surfaces)
 function target(u,v){return surfaces.find(t=>t.hit(u,v))}
 function lookup(job){
  if(/^plumbing[ab]$/.test(job))return surfaces.find(t=>t.id===job[8])
 }
 function nearest(x,y){
  let best=1.5,job
  for(const t of surfaces){
   const [a,b]=t.stops[0],distance=Math.hypot(x-a,y-b)
   if(distance<best){job='plumbing'+t.id;best=distance}
  }
  return job
 }
 return {ready:Promise.all(surfaces.map(t=>t.ready)),surfaces,overlay,target,lookup,nearest}
})()
