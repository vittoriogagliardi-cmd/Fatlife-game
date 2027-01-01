// Keys V1 (v0-2). The approved 2× frame has its shop corner at x=768
// on the rectified elevation. A ends above the handle and tool chest.
const keys12=(()=>{
 const defs=[
  ['a',63,222,255,361,[65,85,893,281],[12.12,-1.23]],
  ['b',796,1180,157,403,[5,5,958,465],[17.85,-3.85]]
 ]
 function brick(w,h){
  // Three horizontal bands, plus a short return around the stone corner.
  // Map every boundary just once so adjacent parts share pixels.
  const X=x=>Math.round((x-796)*w/384),Y=y=>Math.round((y-157)*h/246)
  const l=X(921),r=X(1026),edge=X(820),vent=Y(249),lamp=Y(310),stone=Y(385)
  return [[l,0,r-l,vent],[l,vent,w-l,lamp-vent],[0,lamp,w,stone-lamp],[edge,stone,w-edge,h-stone]]
 }
 const surfaces=defs.map(([id,l,r,top,bottom,[x,y,w,h],stop])=>{
  const slope=l<768?.5:-.5
  const face={x:(646+l+1017.6)*.75,y:(784+top+slope*(l-768)-274)*.75,
   w:(r-l)*.75,h:(bottom-top)*.75}
  const wall=createPaintSpot({
   key:'fatlife.test.play08.keys.12.'+id,background:'modules/environment/keys-spot12/'+id+'.webp',
   editor:{x,y,w,h},face,slope,regions:id==='b'?brick(w,h):[[0,0,w,h]],
   cm:{x:0,y:0,w:Math.round((r-l)*1.35),h:Math.round((bottom-top)*.94)}
  })
  return Object.assign(spotViews(wall,id,false,face,[stop],id.toUpperCase()),{slope})
 })
 const overlay=paintGroup(surfaces)
 function target(u,v){return surfaces.find(t=>t.hit(u,v))}
 function lookup(job){
  if(/^keys[ab]$/.test(job))return surfaces.find(t=>t.id===job[4])
 }
 function nearest(x,y){
  for(const t of surfaces){
   const [a,b]=t.stops[0]
   if(Math.hypot(x-a,y-b)<1.5)return 'keys'+t.id
  }
 }
 return {ready:Promise.all(surfaces.map(t=>t.ready)),surfaces,overlay,target,lookup,nearest}
})()
