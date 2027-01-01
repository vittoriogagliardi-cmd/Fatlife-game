// Nino’s V1 / v6-2. Three approaches and four editor views share one ink plane.
const ninoSpot03=(()=>{
 const holes=[[1882,256,2062,269],[1882,269,1899,440],[2045,269,2062,440],
              [1916,275,2030,394],[2104,128,2296,297],[2337,0,2363,440]]
 const face={x:6252.6,y:726.675,w:1235.25,h:248.25}
 const wall=createPaintSpot({
  key:'fatlife.test.play08.nino.side.03',
  background:'modules/environment/nino-spot03/wall.webp',
  editor:{x:0,y:0,w:2400,h:440},cm:{x:0,y:0,w:1580,h:290},
  face,slope:-.5,regions:[[0,0,2400,440]],holes
 })
 const stops=[[43.85,-24.25],[43.85,-28.5],[43.85,-32.8]]
 let zone=0
 function choose(i){zone=i}
 function view(){return zone===3?[24,127,.38]:[-zone*720,0,1]}
 function point(x,y){
  const [a,b,k]=view()
  return [(x-a)/k,(y-b)/k-34]
 }
 function section(u,v){
  const i=Math.floor((u-face.x)*3/face.w)
  return i>=0&&i<3&&wall.hit(u,v)?i:-1
 }
 function paint(g,art,btn,text,box,bar){
  const [left,top,k]=view()
  box(0,0,960,540,'#18141e')
  g.save();g.translate(left,top);g.scale(k,k)
  g.drawImage(wall.art,0,0);g.globalAlpha=.91;g.drawImage(art,0,34);g.restore()
  bar()
  for(let i=0;i<4;i++){
   const a=318+i*73,w=i===3?111:73,hot=zone===i
   if(hot)box(a+6,-4,w-12,4,'#ffce31')
   text(['A','B','C','Tutta'][i],a+w/2,-22,17,hot?'#ffce31':'#f2e7d5')
   btn(a,-44,w,44,()=>choose(i))
  }
  if(zone===3){
   text('NINO’S PIZZA',480,68,16,'#ffdc8a')
   text('Dipingi su tutta la parete o scegli una zona per i dettagli',480,95,14,'#efe5d6')
  }
 }
 return Object.assign(wall,{paint,point,section,choose,stops,current:()=>zone})
})()
