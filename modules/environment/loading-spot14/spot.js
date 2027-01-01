// Big Sal's Loading Yard, v0-3. Front wall measured in the approved rectified
// 2× frame. Keep the original shutter ink and its projection in the same layer.
const loading14=(()=>{
 const door=new Image()
 door.src='modules/environment/loading-spot14/b.webp'
 const defs=[
  ['a',68,304,221,[55,134,911,340],[.12,-9.98]],
  ['c',1150,1475,222,[55,134,918,341],[10.49,-9.91]]
 ]
 const surfaces=defs.map(([id,l,r,top,[x,y,w,h],stop])=>{
  const slope=.5
  const face={x:(690+l+684)*.75,y:(113+top+slope*(l-34)-1266.8)*.75,
   w:(r-l)*.75,h:(406-top)*.75}
  const wall=createPaintSpot({
   key:'fatlife.test.play08.loading.14.'+id,background:'modules/environment/loading-spot14/'+id+'.webp',
   editor:{x,y,w,h},face,slope,regions:[[0,0,w,h]],
   cm:{x:0,y:0,w:Math.round((r-l)*1.35),h:Math.round((406-top)*.94)}
  })
  return Object.assign(spotViews(wall,id,false,face,[stop],id.toUpperCase()),{slope})
 })
 // B still uses the original 900 × 522 editor and data.marks (zone 0, id 3).
 // An image swap on any one of the three surfaces invalidates the combined ink.
 function overlay(readDoor,paintMark){
  const box={x:1345,y:-579.5,w:292,h:332}
  return paintGroup([surfaces[0],{box,get saved(){
   const img=readDoor()
   return img?.naturalWidth?img:null
  },project(node){
   const g=node.getContext('2d')
   g.scale(node.width/box.w,node.height/box.h)
   g.translate(-box.x,-box.y)
   paintMark(g)
  }},surfaces[1]])
 }
 function target(u,v){return surfaces.find(t=>t.hit(u,v))}
 function lookup(job){
  if(/^loading[ac]$/.test(job))return surfaces.find(t=>t.id===job[7])
 }
 function nearest(x,y){
  for(const t of surfaces){
   const [a,b]=t.stops[0]
   if(Math.hypot(x-a,y-b)<1.5)return 'loading'+t.id
  }
 }
 return {ready:Promise.all([door.decode(),...surfaces.map(t=>t.ready)]),surfaces,door,overlay,target,lookup,nearest}
})()
