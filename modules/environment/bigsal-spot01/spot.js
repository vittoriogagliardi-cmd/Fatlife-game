// Big Sal V4 / v0-0. One transparent paint plane, two material passes.
// The facade follows the +1/2 axis. Coordinates below are independent of the camera.
const salSpot01=(()=>{
 const key='fatlife.test.play08.bigsal.front.01'
 const art=new Image()
 art.src='modules/environment/bigsal-spot01/wall.webp'
 const editor={x:132,y:0,w:809,h:461}
 const face={x:669,y:143,w:193,h:155}
 const box={...face,h:face.h+face.w/2}
 const footX=753,footY=405
 let saved=null
 async function restore(){
  try{
   const src=localStorage.getItem(key)
   if(!src?.startsWith('data:image/png;base64,'))return
   const image=new Image()
   image.src=src
   await image.decode()
   if(image.naturalWidth===editor.w&&image.naturalHeight===editor.h)saved=image
  }catch{ /* Storage unavailable or an invalid image. Keep the rest of the game playable. */ }
 }
 const ready=Promise.all([art.decode(),restore()])
 function hit(x,y){
  const u=(x-face.x)/face.w,v=(y-face.y-(x-face.x)/2)/face.h
  return u>=0&&u<1&&v>=0&&v<1&&inside(u*editor.w,v*editor.h)
 }
 function inside(u,v){
  return u>=0&&v>=0&&u<editor.w&&v<editor.h&&(u<footX||v<footY)
 }
 function open(bg,pen){
  bg.drawImage(art,0,0,960,540)
  // Clip broad caps, drips and marker tips too, even when the pointer leaves the brick.
  pen.beginPath()
  pen.rect(0,0,editor.w,footY)
  pen.rect(0,footY,footX,editor.h-footY)
  pen.clip()
  if(saved)pen.drawImage(saved,0,0)
 }
 function save(layer){
  saved=layer
  try{localStorage.setItem(key,layer.toDataURL('image/png'));return true}
  catch{return false}
 }
 // Compute relief only on entry or when the facade asset changes. Never bake
 // the lighting into the PNG, so reopening does not degrade previous strokes.
 function shading(source,x,y,w,h,make){
  const mask=make(w,h),q=mask.getContext('2d')
  let pixels
  try{pixels=source.getImageData(x,y,w,h)}
  catch{return mask} // local file origins may restrict pixel reads
  const d=pixels.data
  for(let i=0;i<d.length;i+=4){
   const l=(d[i]+2*d[i+1]+d[i+2])/4
   const a=Math.min(92,Math.abs(l-81)*1.12)
   d[i]=l<81?25:255;d[i+1]=l<81?12:198;d[i+2]=l<81?30:132;d[i+3]=a
  }
  q.putImageData(pixels,0,0)
  return mask
 }
 function project(node,o,make){
  const W=node.width,H=node.height,q=node.getContext('2d')
  const texture=make(W,H),bg=texture.getContext('2d')
  const sx=W/box.w,sy=H/box.h
  bg.drawImage(o.el,(o.l+o.ox-box.x)*sx,(o.t+o.oy-box.y)*sy,o.layer.w*sx,o.layer.h*sy)
  const relief=shading(bg,0,0,W,H,make)
  q.clearRect(0,0,W,H)
  q.save()
  q.scale(sx,sy);q.transform(1,.5,0,1,0,0)
  q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high'
  q.globalAlpha=.91
  q.drawImage(saved,0,0,face.w,face.h)
  q.restore()
  q.save();q.globalCompositeOperation='source-atop'
  q.drawImage(relief,0,0);q.restore()
 }
 return {ready,editor,box,inside,hit,open,save,shading,project,get saved(){return saved}}
})()
