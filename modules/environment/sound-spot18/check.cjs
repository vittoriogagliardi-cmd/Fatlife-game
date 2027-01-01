// Run from the repository root after node build.mjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {Image,createCanvas}=require('@napi-rs/canvas')
process.chdir('dist')
const code=['bigsal-spot01','freight-spot04','sound-spot18'].map(name=>
 fs.readFileSync('modules/environment/'+name+'/spot.js','utf8')).join('\n')+'\n;sound18'
const db=new Map()
async function load(){
 const sound=vm.runInNewContext(code,{Image,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)}})
 await sound.ready
 return sound
}
function alpha(c,x,y){return c.getContext('2d').getImageData(Math.floor(x),Math.floor(y),1,1).data[3]}
;(async()=>{
 const sound=await load()
 const bg=createCanvas(1024,512)
 assert.equal(sound.surfaces.length,2)
 for(const t of sound.surfaces){
  const b=t.face,{w,h}=t.editor,ink=createCanvas(w,h)
  assert.equal(t.saved,null)
  assert.equal(t.editor.x+w<=1024&&t.editor.y+h<=512,true)
  const [x0,y0]=t.id==='a'?[992,785.5]:[1523,1051]
  assert(Math.abs(b.x*4/3-5728.96-x0)<.01)
  assert(Math.abs(b.y*4/3+262.48-y0)<.01)
  assert.equal(t.art.naturalWidth,1024)
  for(const [j,stop] of t.stops.entries()){
   const job='sound'+t.id,delta=(j+.5)*b.w/t.stops.length
   assert.equal(sound.nearest(...stop),job)
   assert.equal(sound.target(b.x+delta,b.y+t.slope*delta+b.h*.55),t)
   assert.equal(sound.lookup(job),t)
   t.choose(j)
   const [u,v]=t.point(480,475)
   const [cx,cy]=t.point(480,270)
   assert(!t.inside(cx-t.editor.x,cy-t.editor.y))
   assert(u>=t.editor.x&&u<t.editor.x+w&&v>=t.editor.y&&v<t.editor.y+h)
  }
  t.choose(3);assert.equal(t.point(480,270)[0],512)
  const pen=ink.getContext('2d');t.open(bg.getContext('2d'),pen)
  pen.fillStyle=t.id==='a'?'#ff3030':'#30ff30';pen.fillRect(0,0,w,h)
  assert.equal(t.side,false)
  assert.equal(t.stops.length,1)
  for(let i=0;i<w;i++)assert.equal(alpha(ink,i,h/2),t.inside(i,h/2)?255:0)
  assert(!sound.target(b.x-2,b.y))
  assert(!t.inside(w,h/2))
  assert(!t.inside(w/2,-1))
  for(const [u,v,ok] of [[.02,.97,true],[.13,.97,true],[.02,.88,true],[.5,.5,true],[.9,.05,true]]){
   assert.equal(alpha(ink,w*u,h*v),ok?255:0)
   assert.equal(!!sound.target(b.x+b.w*u,b.y+t.slope*b.w*u+v*b.h),ok)
  }
  for(const v of [-.04,1.04])assert(!sound.target(b.x+b.w/2,b.y+t.slope*b.w/2+v*b.h))
  for(const u of [.005,.22,.52,.79,.995]){
   const x=b.x+b.w*u,y=b.y+b.w*u*t.slope
   for(const v of [.005,.995])assert.equal(sound.target(x,y+b.h*v),t)
   for(const v of [-.005,1.005])assert(!sound.target(x,y+b.h*v))
  }
  assert(t.save(ink))
 }
 assert.equal(db.size,2)
 assert.equal(sound.nearest(31.8,-21.02),'sounda')
 assert.equal(sound.nearest(36.25,-21.38),'soundb')
 const left=sound.surfaces[0].face
 for(let i=370;i<529;i++)assert(!sound.target(left.x+i*.75,left.y+i*.375+7))

 const restored=await load()
 {
  const p=restored.overlay
  assert(p.saved)
  const b=p.box,c=createCanvas(Math.ceil(b.w*4/3),Math.ceil(b.h*4/3))
  p.project(c,{el:bg,l:b.x,t:b.y,ox:0,oy:0,layer:b},createCanvas)
  for(const t of restored.surfaces){
   assert.equal(t.saved.naturalWidth,t.editor.w)
   const f=t.face
   function sample(u,v){
    return alpha(c,(f.x-b.x+u*f.w)*c.width/b.w,
      (f.y-b.y+v*f.h+u*f.w*t.slope)*c.height/b.h)
   }
   const saved=createCanvas(t.editor.w,t.editor.h)
   const ink=saved.getContext('2d')
   t.open(bg.getContext('2d'),ink)
   const [red,green]=ink.getImageData(100,32,1,1).data
   assert.equal(red>green,t.id==='a')
   assert.equal(t.slope,.5)
   for(const u of [.1,.45,.9])assert(sample(u,.86)>200)
   assert(sample(.02,.89)>200)
   assert(sample(.15,.89)>200)
   for(let i=2;i<99;i++)assert(sample(i/100,.5)>200)
   // Leave two pixels for antialiasing on this 19 px strip.
   assert.equal(sample(.45,-.16),0)
   assert.equal(sample(.45,1.16),0)
  }
 }
 console.log('Sound City 18 · wood strips, separate PNGs, both stops, glass, threshold and sidewalk exclusions OK')
})().catch(err=>{console.error(err);process.exitCode=1})
