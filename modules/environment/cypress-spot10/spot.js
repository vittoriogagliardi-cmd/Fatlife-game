// Cypress Court. Bounds on the two rectified elevations in the approved 2× frame,
// usable brick on each painting board, then the reachable stop in world tiles.
const cypress10=(()=>{
 const defs=[
  ['a',154,348,177,362,[14,160,872,278],[-51.2,1.1]],
  ['b',659,892,171,343,[136,159,835,281],[-46.92,1.08]],
  ['c',951,1622,51,353,[54,53,844,386],[-45.35,-3.85]],
  ['d',2084,2691,169,340,[50,145,863,297],[-41.74,-8.24]],
  ['e',2940,3580,168,340,[15,125,994,316],[-36.44,-8.05]],
  ['f',3613,4188,59,337,[14,55,951,381],[-33.12,-12.76]]
 ]
 const surfaces=defs.map(([id,l,r,top,bottom,[x,y,w,h],stop],i)=>{
  const piece=i<3?0:1,slope=i%3===2?-.5:.5
  const corner=piece?3598:910,base=piece?1982:1790
  const leftY=top+base-390-Math.abs(l-corner)*.5
  const face={x:(l-6798.48)*.75,y:(leftY-4733.96)*.75,w:(r-l)*.75,h:(bottom-top)*.75}
  const wall=createPaintSpot({
   key:'fatlife.test.play08.cypress.10.'+id,background:'modules/environment/cypress-spot10/'+id+'.webp',
   editor:{x,y,w,h},face,slope,regions:[[0,0,w,h]],
   cm:{x:0,y:0,w:Math.round((r-l)*1.35),h:Math.round((bottom-top)*.94)}
  })
  return Object.assign(spotViews(wall,id,false,face,[stop],id.toUpperCase()),{slope,piece})
 })
 const overlays=[paintGroup(surfaces.slice(0,3)),paintGroup(surfaces.slice(3))]
 function target(u,v){return surfaces.find(t=>t.hit(u,v))}
 function lookup(job){
  if(/^cypress[a-f]$/.test(job))return surfaces.find(t=>t.id===job[7])
 }
 function nearest(x,y){
  let best=1.5,job
  for(const t of surfaces){
   const [a,b]=t.stops[0],d=Math.hypot(x-a,y-b)
   if(d<best){job='cypress'+t.id;best=d}
  }
  return job
 }
 return {ready:Promise.all(surfaces.map(t=>t.ready)),surfaces,overlays,target,lookup,nearest}
})()
