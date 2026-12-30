// Instantiated inside scene04. Screen coordinates use the unscaled 960 x 540 HUD.
function mountLCD(){
 const button=document.createElement('button')
 button.id='fl-map';button.type='button';button.hidden=true
 button.setAttribute('aria-label','Apri la mappa di Mott Haven')
 const face=document.createElement('canvas'),p=face.getContext('2d')
 face.width=face.height=320;button.append(face)
 const shell=document.createElement('img');shell.alt='';shell.draggable=false
 shell.src='__CASE__';button.append(shell)
 document.querySelector('main').append(button)
 const size=136,margin=10
 Object.assign(button.style,{position:'absolute',bottom:100*margin/540+'%',right:100*margin/960+'%',width:100*size/960+'%',height:100*size/540+'%',border:'none',padding:0,margin:0,background:'transparent',zIndex:3,cursor:'pointer',touchAction:'manipulation',borderRadius:'40%',webkitTapHighlightColor:'transparent'})
 for(const item of [shell,face])Object.assign(item.style,{width:'100%',height:'100%',position:'absolute',inset:'0',pointerEvents:'none'})
 const prevent=e=>{e.stopPropagation();pointer85=null}
 button.addEventListener('pointerdown',prevent)
 button.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')e.stopPropagation()})
 button.addEventListener('click',e=>{
  prevent(e)
  if(!button.hidden&&mode==='pilot'&&!shop85&&!overview85&&!grab){
   button.blur();button.hidden=true;mapToggle()
  }
 })
 // Cache the map at twelve pixels per tile, using the same lot shifts as collision geometry.
 const unit=12,x0=-84,y0=-70,atlas=document.createElement('canvas')
 atlas.width=188*unit;atlas.height=104*unit
 const q=atlas.getContext('2d')
 q.setTransform(unit,0,0,unit,-x0*unit,-y0*unit)
 function fill(x,y,w,b,col){q.fillStyle=col;q.fillRect(x,y,w,b)}
 fill(x0,y0,188,104,'#969b6b')
 q.beginPath()
 for(let x=-186;x<106;x+=1.2){q.moveTo(x,y0);q.lineTo(x+104,y0+104)}
 q.strokeStyle='#7d8059';q.lineWidth=.11;q.stroke()
 fill(-LX-2,-LY-2,LX+RX+4,LY+8,'#d4d7a4')
 for(const a of lots){
  fill(a.x-2,a.y-16,a.w,18,'#575b3d')
  fill(a.x-1.83,a.y-15.83,a.w-.34,17.66,'#b3b886')
  fill(a.x,a.y-14,a.w-4,14,'#939969')
 }
 for(const a of sites){
  for(const [j,[x,y,w,d]] of blocks[a.i][5].entries()){
   const [dx,dy]=shifts[a.i+'-'+j]||[0,0]
   fill(a.x+x+dx,a.y+y-14+dy,w,d,'#333724')
  }
 }
 fill(sites[0].x,sites[0].y-13,12,2.1,'#333724')
 const shade=p.createRadialGradient(160,160,50,160,160,122)
 shade.addColorStop(0,'rgba(8,12,4,0)');shade.addColorStop(.85,'rgba(8,12,4,.09)');shade.addColorStop(1,'rgba(8,12,4,.63)')
 let lastX,lastY
 function dot(r,color){p.fillStyle=color;p.beginPath();p.arc(160,160,r,0,Math.PI*2);p.fill()}
 function update(){
  const show=mode==='pilot'&&!overview85&&!shop85
  if(!show){if(!button.hidden)button.hidden=true;return}
  if(!button.hidden&&h.x===lastX&&h.y===lastY)return
  lastX=h.x;lastY=h.y;button.hidden=false
  p.save()
  dot(122,'#bfc58c');p.clip()
  p.save()
  // Same orientation as project(), omitting height, curb and camera lag.
  p.translate(160,160);p.transform(6.6,3.3,-6.6,3.3,0,0)
  p.imageSmoothingEnabled=true
  p.drawImage(atlas,(h.x-29-x0)*unit,(h.y-29-y0)*unit,58*unit,58*unit,-29,-29,58,58)
  p.restore()
  p.fillStyle=shade;p.fillRect(38,38,244,244)
  p.fillStyle='#19290f10'
  for(let i=40;i<281;i+=3)p.fillRect(38,i,244,1)
  dot(10,'#4d2619');dot(8.7,'#fff7ce');dot(6.6,'#ef2612')
  p.restore()
 }
 face.addEventListener('contextrestored',()=>{lastX=null})
 window.addEventListener('pageshow',()=>{lastX=null})
 return update
}
const syncLCD=mountLCD()
