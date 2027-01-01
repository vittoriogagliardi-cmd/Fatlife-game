// Public School V1. Approved 2× street coordinates, before the camera offset.
// The two pieces each retain one overlay. Only the courtyard has linked views.
const school06=(()=>{
 const defs=[
  ['a',350,948,492,110,816,[[53.3,-21]]],
  ['b',1003,1213.5,907,96,829,[[56.77,-23.14],[56.82,-26],[56.8,-28.45]]],
  ['c',2615,1056.5,400,124,809,[[63.32,-28.75]]],
  ['d',3178,1278,353,14,760,[[65.9,-31.44]]]
 ]
 function canopy(w,h){
  // D follows the open brick under the tree. Quantize at editor pixel
  // boundaries so the brush clip, saved pixels and street hit test agree.
  const rows=[]
  for(let y=0;y<h;y++){
   const v=y*266/h
   const edge=v<132?278:v<229?278+(v-132)*60/97:338+(v-229)*15/37
   const width=Math.floor(w*edge/353),last=rows[rows.length-1]
   if(last&&last[2]===width)last[3]++
   else rows.push([0,y,width,1])
  }
  return rows
 }
 const surfaces=defs.map(([id,x,y,w,left,width,stops],i)=>{
  const slope=i%2?-.5:.5,piece=i<2?1:0
  const face={x:(x+9042)*.75,y:(y+616)*.75,w:w*.75,h:266*.75}
  const editor={x:left,y:74,w:width,h:374}
  const wall=createPaintSpot({
   key:'fatlife.test.play08.school.06.'+id,background:'modules/environment/school-spot06/'+id+'.webp',
   editor,face,slope,regions:id==='d'?canopy(width,editor.h):[[0,0,width,editor.h]],
   cm:{x:0,y:0,w:Math.round(w*1.35),h:250}
  })
  const view=spotViews(wall,id,id==='b',face,stops,id.toUpperCase())
  return Object.assign(view,{piece,slope})
 })
 const overlays=[paintGroup(surfaces.slice(2)),paintGroup(surfaces.slice(0,2))]
 function target(u,v){
  for(const t of surfaces)if(t.hit(u,v)){
   const z=t.side?Math.floor(3*(u-t.face.x)/t.face.w):0
   return 'school'+t.id+z
  }
 }
 function nearest(x,y){
  let best=1.5,job
  for(const t of surfaces)t.stops.forEach(([a,b],n)=>{
   const d=Math.hypot(x-a,y-b)
   if(d<best){job='school'+t.id+n;best=d}
  })
  return job
 }
 function lookup(job){
  if(!/^school[a-d][0-2]$/.test(job))return
  const t=surfaces.find(t=>t.id===job[6]),z=Number(job[7])
  if(t.stops[z])return {t,z}
 }
 return {ready:Promise.all(surfaces.map(t=>t.ready)),surfaces,overlays,target,nearest,lookup}
})()
