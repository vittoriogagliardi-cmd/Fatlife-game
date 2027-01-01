// Clothing V2, v5-1. Two accessible panels share one transparent ink layer.
// The guide is masked, so one continuous gesture can cross the metalwork.
const tony07=(()=>{
 const face={x:(1070+523+4561.6)*.75,y:(1094+158-523*.5-1534)*.75,w:472*.75,h:274*.75}
 const editor={x:42,y:18,w:1416,h:822}
 const wall=createPaintSpot({
  key:'fatlife.test.play08.clothing.07',
  background:'modules/environment/clothing-spot07/wall.webp',
  editor,face,slope:-.5,cm:{x:0,y:0,w:637,h:258},
  regions:[[0,0,813,732],[864,192,552,630]],
  holes:[[1071,714,1221,822]]
 })
 const stops=[[23.1,-26.6],[22.87,-28.45]]
 let zone=2,bottom=false
 function choose(i){zone=i;bottom=false}
 function view(){
  if(zone===2)return [30,7.2,.6]
  return [zone===0?0:-540,bottom?-336:0,1]
 }
 function point(x,y){
  const [u,v,k]=view()
  return [(x-u)/k,(y-v)/k]
 }
 function target(u,v){
  if(wall.hit(u,v))return u<face.x+288*.75?'tony0':'tony1'
 }
 function nearest(x,y){
  let best=1.5,job
  stops.forEach(([u,v],i)=>{
   const d=Math.hypot(u-x,v-y)
   if(d<best){job='tony'+i;best=d}
  })
  return job
 }
 function paint(g,art,btn,text,box,bar){
  const [u,v,k]=view()
  box(0,0,960,540,'#161318')
  g.save();g.translate(u,v);g.scale(k,k)
  g.drawImage(wall.art,0,0);g.globalAlpha=.91;g.drawImage(art,editor.x,editor.y);g.restore()
  bar()
  function option(x,w,label,hot,fn){
   if(hot)box(x+6,-4,w-12,4,'#ffce31')
   text(label,x+w/2,-22,16,hot?'#ffce31':'#f2e7d5');btn(x,-44,w,44,fn)
  }
  for(let i=0;i<3;i++)option(310+i*65,i===2?92:65,['A','B','Tutta'][i],zone===i,()=>choose(i))
  if(zone!==2){
   option(560,75,'Alto',!bottom,()=>bottom=false)
   option(635,75,'Basso',bottom,()=>bottom=true)
  }
 }
 return Object.assign(wall,{face,stops,choose,current:()=>zone,paint,point,boardSize:[1500,876],target,nearest})
})()
