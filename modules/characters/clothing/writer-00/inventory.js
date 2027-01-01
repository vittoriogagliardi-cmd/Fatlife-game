// Transparent silhouettes for the open inventory. Keep the approved interiors.
function openBag00(image,i){
 const c=canvas(524,290),p=c.getContext('2d')
 const contour=[
  [[40,127],[48,95],[68,65],[97,44],[121,38],[157,38],[175,16],[205,5],[319,5],[351,17],[364,36],[406,38],[430,45],[449,62],[471,91],[477,123],[484,155],[478,205],[460,232],[425,251],[390,257],[365,257],[346,278],[323,289],[203,289],[176,279],[158,258],[109,256],[76,244],[54,227],[42,202]],
  [[48,167],[57,76],[67,52],[86,42],[156,39],[165,17],[182,8],[327,8],[347,17],[355,41],[424,41],[458,56],[472,165],[467,211],[453,231],[423,251],[364,252],[354,269],[331,284],[191,284],[170,270],[159,252],[96,251],[62,229],[50,207]],
  [[19,115],[26,77],[48,72],[52,38],[64,27],[113,25],[116,4],[174,4],[176,24],[346,24],[348,4],[406,4],[409,25],[461,28],[470,71],[495,80],[505,122],[500,190],[484,207],[463,228],[443,257],[380,258],[380,264],[374,267],[374,285],[343,285],[343,267],[337,264],[337,258],[184,258],[184,264],[177,267],[177,285],[147,285],[147,267],[141,264],[141,258],[80,257],[60,229],[46,209],[26,199]]
 ][i]
 p.beginPath()
 for(const [x,y] of contour)p.lineTo(x,y)
 p.closePath()
 if(i===0){p.rect(189,26,145,12);p.rect(192,257,139,10)}
 if(i===1){p.rect(193,28,125,11);p.rect(191,252,142,13)}
 p.clip('evenodd');p.drawImage(image,0,0)
 return c
}

// One holder across the three bag styles. Closed sprites from the approved sheet.
const singleMarker=(()=>{
 const ids=['pilot','mini','uni','mop']
 const sprites=[[68,189,113,575],[405,319,158,445],[770,436,192,328],[1197,290,139,474]]
 const layouts=[[266,81,79,112],[270,76,75,107],[268,54,76,108]]
 function choose(request,saved){
  const n=ids.indexOf(request)
  return n>=0?n:Math.max(0,ids.indexOf(saved))
 }
 function draw(p,atlas,k,cx,cy,limit,maxWidth){
  const frame=sprites[k],s=Math.min(limit/frame[3],maxWidth/frame[2])
  const w=Math.round(frame[2]*s),h=Math.round(frame[3]*s)
  p.save();p.imageSmoothingEnabled=true;p.imageSmoothingQuality='high'
  p.drawImage(atlas,...frame,Math.round(cx-w/2),Math.round(cy-h/2),w,h);p.restore()
 }
 // Draw at bag resolution, then reuse the raster for both the HUD and preview.
 function holder(p,atlas,k,variant,out,interior){
  const [x,y,w,h]=layouts[variant],mid=w>>1,cy=h>>1
  const colors=[['#17151e','#34303d','#726774'],['#211914','#503926','#977353'],['#181b14','#3b3c2a','#817858']][variant]
  p.save();p.translate(x,y)
  // Continue the same metal trim, well and fabric into the new column.
  p.drawImage(interior,x-92,y,48,h,-48,0,48,h)
  const block=(x,y,w,h,c)=>{p.fillStyle=c;p.fillRect(x,y,w,h)}
  const thread=(a,b,n,c)=>{for(let j=0;j<n;j+=5)block(a,b+j,1,3,c)}
  block(0,0,w,h,'#0c0a10')
  block(2,2,w-4,h-4,colors[0])
  for(let i=3;i<w-3;i++){
   const d=Math.min(i,w-1-i)
   if(d<15||d>42)block(i,2,1,h-4,'rgba(0,0,0,'+(d<15?(15-d)/20:(d-42)/55)+')')
   for(let j=3+(i%3);j<h-3;j+=3){
    p.globalAlpha=((i*43+j*17+i*j)%23)/126
    block(i,j,1,1,colors[2])
   }
   p.globalAlpha=1
  }
  for(const a of [5,w-10]){
   block(a,3,5,h-6,'#0d0a10')
   block(a+1,3,3,h-6,colors[1]);thread(a+2,5,h-9,colors[2])
  }
  const span=[h-8,h-16,h-28,h-11][k],wide=[23,35,49,29][k]
  if(!out)draw(p,atlas,k,mid,cy,span,wide)
  const z=cy+4
  block(12,z-2,w-24,20,'#0e0b12')
  for(let j=0;j<15;j++){
   block(12,z+j,w-24,1,j===0?colors[2]:j===1||j===13?colors[1]:colors[0])
   for(let a=13+(j%2);a<w-12;a+=2)block(a,z+j,1,1,j<2?'#29242b':colors[1])
  }
  for(const a of [15,w-20]){block(a,z-1,5,17,colors[1]);thread(a+2,z,15,colors[2])}
  p.restore()
 }
 function contains(v,x,y){const [l,t,w,h]=layouts[v];return x*2>=l&&x*2<l+w&&y*2>=t&&y*2<t+h}
 return {ids,choose,draw,holder,contains}
})()

// Shared geometry for drawing, touch and the standalone viewer in logical coordinates.
const bagGrid=(()=>{
 const origin=[[54,58],[56,53],[55,42]]
 function center(v,i){return [origin[v][0]+22*(i%4),origin[v][1]+25*Math.floor(i/4)]}
 function slot(v,x,y){
  const [ox,oy]=origin[v],col=Math.floor((x-ox+11)/22),row=Math.floor((y-oy+12.5)/25)
  return row<0||row>1||col<0||col>3?-1:row*4+col
 }
 function paint(g,x,y,v,icon){
  for(let i=0;i<8;i++){
   const [dx,dy]=center(v,i),cx=x+dx,cy=y+dy
   g.fillStyle='#160f17';g.beginPath();g.arc(cx,cy,11,0,7);g.fill()
   const img=icon(i)
   if(img)g.drawImage(img,cx-10,cy-10,20,20)
  }
 }
 return {center,slot,paint}
})()
