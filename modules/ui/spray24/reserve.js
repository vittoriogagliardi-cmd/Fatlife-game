// Play 08.14 · Original is 60 s. Store the fraction of paint, never a tip-dependent duration.
const sprayReserve=(()=>{
 const seconds=Object.freeze([90,60,50,40,30])
 function create(clock=()=>performance.now()){
  const levels=Array(8).fill(1)
  let stroke=null
  function restore(saved){
   stroke=null
   for(let i=0;i<8;i++){
    const f=saved?.[i]
    levels[i]=Number.isFinite(f)&&f>=0&&f<=1?f:1
   }
  }
  function begin(slot,cap){
   if(stroke||!(levels[slot]>0)||!seconds[cap])return false
   stroke={slot,initial:levels[slot],start:clock(),duration:seconds[cap]*1000}
   return true
  }
  // Pointer moves, held strokes and releases share one start time. Never accumulate per event.
  function sample(){
   if(!stroke)return -1
   const {slot,initial,start,duration}=stroke
   const fraction=initial-Math.max(0,clock()-start)/duration
   if(fraction<=1e-10){levels[slot]=0;stroke=null;return slot}
   levels[slot]=fraction
   return -1
  }
  function stop(){const depleted=sample();stroke=null;return depleted}
  return {levels,restore,begin,sample,stop,get active(){return !!stroke}}
 }
 function ink(f){return f<.10?'#ff4a38':f<.25?'#ffb32b':'#fff3d2'}
 // Same geometry as the approved 524 x 290 bag. scale=.5 in the street HUD.
 function meter(g,x,y,scale,L,top){
  const tau=Math.PI*2,startAngle=-Math.PI/2
  g.save();g.translate(x,y);g.scale(scale,scale)
  function circle(r,color){g.fillStyle=color;g.beginPath();g.arc(0,0,r,0,tau);g.fill()}
  function arc(r,w,L,color){g.lineWidth=w;g.strokeStyle=color;g.beginPath();if(L>=1)g.arc(0,0,r,0,tau);else g.arc(0,0,r,startAngle,startAngle+tau*L);g.stroke()}
  circle(21.86,'#08070c')
  if(L<=0||!top){
   circle(19.2,'#26222b');circle(18.3,'#0e0d13')
   arc(17.5,1.3,.25,'#17151e')
   if(L<=0){g.restore();return}
  }else{
   g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
   if(typeof top==='function')top(g)
   else g.drawImage(top,-17.35,-17.35,34.7,34.7)
  }
  arc(19.4,2.25,1,'#383440')
  arc(19.4,L<.10?3.4:L<.25?2.9:2.35,Math.max(.018,L),ink(L))
  g.restore()
 }
 return {seconds,create,ink,meter}
})()
