// Rosa’s Boiler Room, v5-2. The rectified 2× frame has its corner at x=640.
// Keep the plaster between the pipes and the low side strip below the sill.
const boiler15=(()=>{
 const defs=[
  ['a',290,581,224,418,[39,66,947,400],[15.48,-32.44]],
  ['b',658,901,362,416,[5,205,955,260],[18.88,-34.45]]
 ]
 const surfaces=defs.map(([id,l,r,top,bottom,[x,y,w,h],stop])=>{
  const slope=l<640?.5:-.5
  const face={x:(1074+l+4813.76)*.75,y:(765+top+slope*(l-640)-2175.44)*.75,
   w:(r-l)*.75,h:(bottom-top)*.75}
  const wall=createPaintSpot({
   key:'fatlife.test.play08.boiler.15.'+id,background:'modules/environment/boiler-spot15/'+id+'.webp',
   editor:{x,y,w,h},face,slope,regions:[[0,0,w,h]],
   cm:{x:0,y:0,w:Math.round((r-l)*1.35),h:Math.round((bottom-top)*.94)}
  })
  return Object.assign(spotViews(wall,id,false,face,[stop],id.toUpperCase()),{slope})
 })
 const overlay=paintGroup(surfaces)
 function target(u,v){return surfaces.find(t=>t.hit(u,v))}
 function lookup(job){
  if(/^boiler[ab]$/.test(job))return surfaces.find(t=>t.id===job[6])
 }
 function nearest(x,y){
  for(const t of surfaces){
   const [a,b]=t.stops[0]
   if(Math.hypot(x-a,y-b)<1.5)return 'boiler'+t.id
  }
 }
 return {ready:Promise.all(surfaces.map(t=>t.ready)),surfaces,overlay,target,lookup,nearest}
})()
