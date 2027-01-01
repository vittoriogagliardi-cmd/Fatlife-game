// Mott Haven Bakery V1 (v1-0). Rectified coordinates in the approved 2×
// street frame. The corner at x=768 separates the shop from the alley.
const bakery11=(()=>{
 const defs=[
  // id, left, right, top, bottom, editor bounds, stop, handle in local ink pixels
  ['a',597,706,238,421,[85,92,854,390],[-20.85,-5.14],[[402,359,453,390]]],
  ['b',832,1267,211,383,[6,162,1012,285],[-19.12,-8]],
  ['c',1312,1473,146,383,[58,5,937,443],[-19.12,-10.86]],
  ['d',1503,1675,224,422,[45,78,933,407],[-19.31,-12.56],[[442,378,488,407]]]
 ]
 const surfaces=defs.map(([id,l,r,top,bottom,[x,y,w,h],stop,holes=[]])=>{
  const slope=l<768?.5:-.5
  const face={x:(483+l-3043.36)*.75,y:(802+top+slope*(l-768)-2895.68)*.75,
   w:(r-l)*.75,h:(bottom-top)*.75}
  const wall=createPaintSpot({
   key:'fatlife.test.play08.bakery.11.'+id,background:'modules/environment/bakery-spot11/'+id+'.webp',
   editor:{x,y,w,h},face,slope,regions:[[0,0,w,h]],holes,
   cm:{x:0,y:0,w:Math.round((r-l)*1.35),h:Math.round((bottom-top)*.94)}
  })
  return Object.assign(spotViews(wall,id,false,face,[stop],id.toUpperCase()),{slope})
 })
 const overlay=paintGroup(surfaces)
 function target(u,v){return surfaces.find(t=>t.hit(u,v))}
 function lookup(job){
  if(/^bakery[a-d]$/.test(job))return surfaces.find(t=>t.id===job[6])
 }
 function nearest(x,y){
  let best=1.5,job
  for(const t of surfaces){
   const [a,b]=t.stops[0],d=Math.hypot(x-a,y-b)
   if(d<best){job='bakery'+t.id;best=d}
  }
  return job
 }
 return {ready:Promise.all(surfaces.map(t=>t.ready)),surfaces,overlay,target,lookup,nearest}
})()
