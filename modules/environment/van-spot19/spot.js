// Q05. One transparent original, in pixels of the approved 1774 × 887 side view.
// Keep the two outlines independent of the sprite's screen position.
const van19=(()=>{
 const door=[[260,356],[349,356],[349,431],[405,431],[444,377],[533,377],[533,434],[670,434],[670,674],[654,710],[430,710],[413,626],[391,583],[368,559],[327,545],[267,539]]
 const cargo=[[645,94],[1739,94],[1748,346],[1754,466],[1660,466],[1660,549],[1749,549],[1748,639],[1701,639],[1701,719],[1580,719],[1555,643],[1510,599],[1475,577],[1263,577],[1208,599],[1160,651],[1133,717],[675,717],[670,674],[670,434],[667,390],[648,328]]
 // The street points are relative to (330,385) on van.webp before the -1/2 shear.
 const front=[[79,104],[99,104],[99,126],[125,126],[133,114],[161,114],[161,125],[198,125],[198,185],[189,202],[127,202],[121,184],[111,169],[99,161],[80,157]]
 const back=[[194,30],[483,30],[489,87],[501,109],[502,140],[478,140],[478,165],[499,165],[489,195],[459,200],[454,182],[444,171],[433,165],[368,165],[353,171],[342,182],[333,201],[202,201],[198,185],[198,125],[197,104],[191,92]]
 // Trace just the outer contour. Two adjacent anti-aliased clips would
 // leave a hairline break in a stroke crossing the door seam.
 function join(a,b){
  const i=a.findIndex(([x,y])=>x===b.at(-3)[0]&&y===b.at(-3)[1])
  return [...a.slice(i+2),...a.slice(0,i+1),...b.slice(-2),...b.slice(0,-3)]
 }
 const panel=join(door,cargo),metal=join(front,back)
 function contains(poly,x,y){
  let inside=false
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
   const [u,v]=poly[i],[a,b]=poly[j]
   if((v>y)!==(b>y)&&x<u+(a-u)*(y-v)/(b-v))inside=!inside
  }
  return inside
 }
 function clip(q,poly,x,y){
  q.beginPath()
  for(const [u,v] of poly)q.lineTo(u-x,v-y)
  q.closePath();q.clip()
 }
 const editor={x:260,y:94,w:1494,h:625}
 const wall=createPaintSpot({
  key:'fatlife.test.play08.van.19',background:'modules/environment/van-spot19/side.webp',
  editor,cm:{x:0,y:0,w:440,h:156},regions:[[0,0,editor.w,editor.h]],
  face:{x:409,y:375.5,w:423,h:172},slope:-.5
 })
 const stops=[[48.24,-2.36],[48.28,-4.08]]
 function target(u,v){
  const x=u-330,y=v-385+x*.5
  if(x<79||x>502||y<30||y>202)return
  if(contains(front,x,y))return 'van0'
  if(contains(back,x,y))return 'van1'
 }
 function nearest(x,y){
  let best=1.5,job
  stops.forEach(([u,v],i)=>{
   const d=Math.hypot(u-x,v-y)
   if(d<best){job='van'+i;best=d}
  })
  return job
 }
 function inside(x,y){return contains(panel,x+editor.x,y+editor.y)}
 function open(bg,pen){
  clip(pen,panel,editor.x,editor.y)
  wall.open(bg,pen)
 }
 let zone=2
 const views=[[-115,-351,1.16],[-375,-35,.75],[1,30.5,.54]]
 function choose(i){zone=i}
 function point(x,y){
  const [u,v,k]=views[zone]
  return [(x-u)/k,(y-v)/k]
 }
 function paint(g,art,btn,text,box,bar){
  const [u,v,k]=views[zone]
  box(0,0,960,540,'#161318')
  g.save();g.translate(u,v);g.scale(k,k)
  g.drawImage(wall.art,0,0);g.globalAlpha=.91;g.drawImage(art,editor.x,editor.y);g.restore()
  bar()
  for(const [i,label] of ['A','B','Tutta'].entries()){
   const x=350+80*i,w=i===2?100:80,hot=zone===i
   if(hot)box(x+6,-4,w-12,4,'#ffce31')
   text(label,x+w/2,-22,16,hot?'#ffce31':'#f2e7d5');btn(x,-44,w,44,()=>choose(i))
  }
 }
 // Register the mirror, door seam, wheel arch and tail light separately.
 // Only rebuild the small projected layer after a new save or sprite change.
 const anchors=[[79,260],[99,349],[125,405],[133,444],[161,533],[198,670],[333,1133],[368,1263],[433,1475],[459,1580],[478,1660],[502,1754]]
 let cache,base,original
 function draw(g,x,y,sprite,make){
  const ink=wall.saved
  if(!ink)return
  const left=409,top=163,w=423,h=385
  if(original!==ink||base!==sprite){
   cache=make(w,h)
   const q=cache.getContext('2d')
   q.save();q.transform(1,-.5,0,1,330-left,385-top)
   clip(q,metal,0,0)
   q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high'
   // Assemble the strips before shearing so their joints land on whole pixels.
   const flat=make(w,172),p=flat.getContext('2d')
   p.imageSmoothingQuality='high'
   for(let i=1;i<anchors.length;i++){
    const [a,u]=anchors[i-1],[b,v]=anchors[i]
    p.drawImage(ink,u-editor.x,0,v-u,editor.h,a-79,0,b-a,172)
   }
   q.globalAlpha=.91;q.drawImage(flat,79,30);q.restore()
   const texture=make(w,h),t=texture.getContext('2d')
   t.drawImage(sprite,-left,-top)
   q.globalCompositeOperation='source-atop'
   q.drawImage(wall.shading(t,0,0,w,h,make),0,0)
   original=ink;base=sprite
  }
  g.drawImage(cache,x+left,y+top)
 }
 return {ready:wall.ready,art:wall.art,cm:wall.cm,editor,boardSize:[1774,887],stops,
  get saved(){return wall.saved},save:wall.save,shading:wall.shading,open,inside,
  nearest,target,draw,point,choose,current:()=>zone,paint}
})()
