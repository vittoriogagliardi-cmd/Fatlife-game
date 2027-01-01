// Sound City Records (v6-1). The two rectified wood strips are only 19 px
// high at 2×. Keep their tops below the sill and their ends clear of the door.
const sound18=(()=>{
 const defs=[
  ['a',65,433,389,408,[6,443,1012,64],[31.59,-21.02]],
  ['b',596,970,389,408,[6,425,1012,82],[36.05,-21.38]]
 ]
 const surfaces=defs.map(([id,l,r,top,bottom,[x,y,w,h],stop])=>{
  const slope=.5
  const face={x:(927+l+5728.96)*.75,y:(364+top+slope*l-262.48)*.75,
   w:(r-l)*.75,h:(bottom-top)*.75}
  const wall=createPaintSpot({
   key:'fatlife.test.play08.sound.18.'+id,background:'modules/environment/sound-spot18/'+id+'.webp',
   editor:{x,y,w,h},face,slope,regions:[[0,0,w,h]],
   cm:{x:0,y:0,w:Math.round((r-l)*1.35),h:Math.round((bottom-top)*.94)}
  })
  return Object.assign(spotViews(wall,id,false,face,[stop],id.toUpperCase()),{slope})
 })
 const overlay=paintGroup(surfaces)
 function target(u,v){return surfaces.find(t=>t.hit(u,v))}
 function lookup(job){
  if(/^sound[ab]$/.test(job))return surfaces.find(t=>t.id===job[5])
 }
 function nearest(x,y){
  let best=1.5,job
  for(const t of surfaces){
   const [a,b]=t.stops[0],distance=Math.hypot(x-a,y-b)
   if(distance<best){best=distance;job='sound'+t.id}
  }
  return job
 }
 return {ready:Promise.all(surfaces.map(t=>t.ready)),surfaces,overlay,target,lookup,nearest}
})()
