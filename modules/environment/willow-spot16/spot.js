// Willow Playground (v4-0), measured on the approved rectified 2× elevation.
const willow16=(()=>{
 const defs=[
  ['a',8,234,91,331,[4,4,1016,466],[-25.52,-30.45]],
  ['b',471,765,321,365,[5,180,1014,328],[-21.74,-30.39]],
  ['c',771,1375,328,366,[5,210,949,297],[-19.42,-33.5]]
 ]
 // Register the sign and the lantern independently. Each pair maps a pixel
 // in the original transparent ink to a local 2× coordinate on the brick.
 const X=[[0,0],[203,40],[452,149],[740,169],[860,220],[1016,226]]
 const Y=[[0,0],[78,54],[165,86],[264,141],[395,202],[466,240]]
 const cutouts=[[1,2,2,4],[3,1,4,3]]
 function holes(i){
  return cutouts.map(([l,t,r,b])=>[X[l][i],Y[t][i],X[r][i],Y[b][i]])
 }
 function register(wall,face){
  const excluded=holes(1)
  wall.hit=(u,v)=>{
   const x=(u-face.x)/.75,y=(v-face.y)/.75-x*.5
   return x>=0&&x<226&&y>=0&&y<240&&!excluded.some(([l,t,r,b])=>x>=l&&x<r&&y>=t&&y<b)
  }
  const project=wall.project
  wall.project=(node,o,make)=>{
   const ink=make(904,960),g=ink.getContext('2d')
   g.scale(4,4)
   for(let j=1;j<Y.length;j++)for(let i=1;i<X.length;i++){
    const [u,x]=X[i-1],[v,y]=Y[j-1]
    if(excluded.some(([l,t,r,b])=>x>=l&&x<r&&y>=t&&y<b))continue
    g.drawImage(wall.saved,u,v,X[i][0]-u,Y[j][0]-v,x,y,X[i][1]-x,Y[j][1]-y)
   }
   project(node,o,make,ink)
  }
 }
 // The swing frame is baked into the park sprite. Only mask the projection,
 // so the complete tag remains available when reopening the editor.
 function swing(wall){
  const project=wall.project
  wall.project=(node,o,make)=>{
   project(node,o,make)
   const g=node.getContext('2d')
   g.save();g.scale(node.width/604,node.height/340)
   g.globalCompositeOperation='destination-out'
   g.beginPath();g.arc(506,74,11,0,Math.PI*2);g.fill()
   g.lineWidth=20;g.beginPath()
   for(const [x,y] of [[455,205],[585,186],[617,130]]){
    g.moveTo(506,74);g.lineTo(x,y)
   }
   g.stroke();g.restore()
  }
 }
 const surfaces=defs.map(([id,l,r,top,bottom,[x,y,w,h],stop])=>{
  const slope=l<768?.5:-.5
  const face={x:(945+l-304.96)*.75,y:(846+top+slope*(l-768)-4480.08)*.75,
   w:(r-l)*.75,h:(bottom-top)*.75}
  const wall=createPaintSpot({
   key:'fatlife.test.play08.willow.16.'+id,background:'modules/environment/willow-spot16/'+id+'.webp',
   editor:{x,y,w,h},face,slope,regions:[[0,0,w,h]],holes:id==='a'?holes(0):[],
   cm:{x:0,y:0,w:Math.round((r-l)*1.35),h:Math.round((bottom-top)*.94)}
  })
  if(id==='a')register(wall,face)
  if(id==='c')swing(wall)
  return Object.assign(spotViews(wall,id,false,face,[stop],id.toUpperCase()),{slope})
 })
 const overlay=paintGroup(surfaces)
 function target(u,v){return surfaces.find(t=>t.hit(u,v))}
 function lookup(job){
  if(/^willow[abc]$/.test(job))return surfaces.find(t=>t.id===job[6])
 }
 function nearest(x,y){
  for(const t of surfaces){
   const [a,b]=t.stops[0]
   if(Math.hypot(x-a,y-b)<1.5)return 'willow'+t.id
  }
 }
 return {ready:Promise.all(surfaces.map(t=>t.ready)),surfaces,overlay,target,lookup,nearest}
})()
