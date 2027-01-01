// Wait for the file without forcing the browser to decode every bitmap
// simultaneously. drawImage can decode the background on first use.
function waitForGameImage(image){
 if(typeof EventTarget==='undefined'||!(image instanceof EventTarget))return image.decode()
 return new Promise((resolve,reject)=>{
  const finish=()=>{
   image.removeEventListener('load',finish)
   image.removeEventListener('error',finish)
   if(image.naturalWidth&&image.naturalHeight)resolve()
   else reject(new Error('Immagine non disponibile: '+image.src.slice(0,120)))
  }
  if(image.complete)return finish()
  image.addEventListener('load',finish)
  image.addEventListener('error',finish)
 })
}

// Register just the active canvases on reload. A link, history navigation
// or the isolated fitting room must not erase the player's work.
const reloadedSpotKeys=(()=>{
 const timing=globalThis.performance
 const nav=timing?.getEntriesByType?.('navigation')?.[0]
 const reload=nav?nav.type==='reload':timing?.navigation?.type===1
 if(!reload||new URLSearchParams(location.search).get('clothing')==='test')return null
 return new Set()
})()

// The slope selects a front (+1/2) or side (-1/2) facade. The editor and
// hit-test use the same union of rectangles in local ink coordinates.
function createPaintSpot({key,background,editor,face,regions,cm,slope=.5,holes=[],coverBase=false}){
 const art=new Image()
 art.src=background
 const rise=Math.min(0,slope*face.w)
 const box={...face,y:face.y+rise,h:face.h+Math.abs(slope)*face.w}
 let saved=null
 async function restore(){
  if(reloadedSpotKeys){reloadedSpotKeys.add(key);return}
  try{
   const src=localStorage.getItem(key)
   if(!src?.startsWith('data:image/png;base64,'))return
   const image=new Image()
   image.src=src
   await waitForGameImage(image)
   if(image.naturalWidth===editor.w&&image.naturalHeight===editor.h)saved=image
  }catch{ /* Storage unavailable or an invalid image. Keep the rest of the game playable. */ }
 }
 const ready=Promise.all([waitForGameImage(art),restore()])
 function hit(x,y){
  const u=(x-face.x)/face.w,v=(y-face.y-slope*(x-face.x))/face.h
  return u>=0&&u<1&&v>=0&&v<1&&inside(u*editor.w,v*editor.h)
 }
 function inside(u,v){
  return regions.some(([x,y,w,h])=>u>=x&&v>=y&&u<x+w&&v<y+h)&&!holes.some(([a,b,r,d])=>u>=a&&u<r&&v>=b&&v<d)
 }
 function open(bg,pen){
  bg.drawImage(art,0,0,bg.canvas.width,bg.canvas.height)
  // Clip broad caps, drips and marker tips too, even when the pointer leaves the brick.
  pen.beginPath()
  for(const region of regions)pen.rect(...region)
  for(const [x,y,r,d] of holes)pen.rect(x,y,r-x,d-y)
  pen.clip('evenodd')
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
   // On a painted sign keep only the deep mortar shadows. Do not copy
   // the bright letters into an opaque coat of paint.
   const a=coverBase?Math.max(0,44-l):Math.min(92,Math.abs(l-81)*1.12)
   d[i]=l<81?25:255;d[i+1]=l<81?12:198;d[i+2]=l<81?30:132;d[i+3]=a
  }
  q.putImageData(pixels,0,0)
  return mask
 }
 function project(node,o,make,ink=saved){
  const W=node.width,H=node.height,q=node.getContext('2d')
  const texture=make(W,H),bg=texture.getContext('2d')
  const sx=W/box.w,sy=H/box.h
  bg.drawImage(o.el,(o.l+o.ox-box.x)*sx,(o.t+o.oy-box.y)*sy,o.layer.w*sx,o.layer.h*sy)
  const relief=shading(bg,0,0,W,H,make)
  q.clearRect(0,0,W,H)
  q.save()
  q.scale(sx,sy);q.transform(1,slope,0,1,0,-rise)
  q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high'
  q.globalAlpha=coverBase?1:.91
  q.drawImage(ink,0,0,face.w,face.h)
  q.restore()
  q.save();q.globalCompositeOperation='source-atop'
  q.drawImage(relief,0,0);q.restore()
 }
 return {ready,art,editor,box,cm,inside,hit,open,save,shading,project,get saved(){return saved}}
}

const salSpot01=createPaintSpot({
 key:'fatlife.test.play08.bigsal.front.01',
 background:'modules/environment/bigsal-spot01/wall.webp',
 editor:{x:132,y:0,w:809,h:461},cm:{x:0,y:0,w:283,h:161},
 face:{x:669,y:143,w:193,h:155},
 regions:[[0,0,809,405],[0,405,753,56]]
})
