// Handball & Hoops V1, v3-0. The sign occupies 1989 × 235 px in the 2×
// study. The unequal widths keep MOTT, HAVEN and ★ 1985 in their own views.
const handball09=(()=>{
 const face={x:(824-2974.4)*.75,y:(359-6189.6)*.75,w:1989*.75,h:235*.75}
 const edges=[0,890,1871,2984],editor={x:0,y:26,w:2984,h:353}
 const wall=createPaintSpot({
  key:'fatlife.test.play08.handball.09',
  background:'modules/environment/handball-spot09/wall.webp',
  editor,face,coverBase:true,regions:[[0,0,editor.w,editor.h]],
  cm:{x:0,y:0,w:2685,h:221}
 })
 const stops=[[-49.48,-34.06],[-44.61,-34.06],[-39.14,-34.06]]
 let zone=3
 function choose(i){zone=i}
 function view(){
  // Neighbouring details overlap. Only the camera moves, never the ink.
  const k=zone===3?928/editor.w:Math.min(1,930/(edges[zone+1]-edges[zone]))
  const mid=zone===3?editor.w/2:(edges[zone]+edges[zone+1])/2
  const x=zone===3?16:Math.max(960-editor.w*k,Math.min(0,480-mid*k))
  return [x,270-225*k,k]
 }
 function point(x,y){
  const [u,v,k]=view()
  return [(x-u)/k,(y-v)/k]
 }
 function section(u,v){
  if(!wall.hit(u,v))return -1
  const x=u-face.x
  return x<593*.75?0:x<1247*.75?1:2
 }
 function nearest(x,y){
  if(y< -34.74||y> -33.45||x< -52||x>= -36)return
  const local=(x+52)*128
  return 'hoops'+(local<619?0:local<1273?1:2)
 }
 function paint(g,art,btn,text,box,bar){
  const [u,v,k]=view()
  box(0,0,960,540,'#161318')
  g.save();g.translate(u,v);g.scale(k,k)
  g.drawImage(wall.art,0,0);g.drawImage(art,editor.x,editor.y);g.restore()
  bar()
  for(let i=0;i<4;i++){
   const x=315+i*73,w=i===3?111:73,hot=zone===i
   if(hot)box(x+6,-4,w-12,4,'#ffce31')
   text(['A','B','C','Tutta'][i],x+w/2,-22,17,hot?'#ffce31':'#f2e7d5')
   btn(x,-44,w,44,()=>choose(i))
  }
 }
 return Object.assign(wall,{face,stops,choose,current:()=>zone,paint,point,section,nearest,boardSize:[2984,450]})
})()
