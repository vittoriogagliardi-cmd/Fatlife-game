// Run from the repository root after node build.mjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {Image,createCanvas}=require('@napi-rs/canvas')
process.chdir('dist')
const code=['bigsal-spot01','freight-spot04','bakery-spot11'].map(name=>
 fs.readFileSync('modules/environment/'+name+'/spot.js','utf8')).join('\n')+'\n;bakery11'
const db=new Map()
async function load(){
 const bakery=vm.runInNewContext(code,{Image,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)}})
 await bakery.ready
 return bakery
}
function alpha(c,x,y){return c.getContext('2d').getImageData(Math.floor(x),Math.floor(y),1,1).data[3]}
;(async()=>{
 const bakery=await load()
 const bg=createCanvas(1024,512)
 assert.equal(bakery.surfaces.length,4)
 for(const t of bakery.surfaces){
  const b=t.face,{w,h}=t.editor,ink=createCanvas(w,h)
  assert.equal(t.saved,null)
  assert.equal(t.art.naturalWidth,1024)
  for(const [j,stop] of t.stops.entries()){
   const job='bakery'+t.id,delta=(j+.5)*b.w/t.stops.length
   assert.equal(bakery.nearest(...stop),job)
   assert.equal(bakery.target(b.x+delta,b.y+t.slope*delta+b.h*.55),t)
   assert.equal(bakery.lookup(job),t)
   t.choose(j)
   const [u,v]=t.point(480,270)
   assert(u>=t.editor.x&&u<t.editor.x+w&&v>=t.editor.y&&v<t.editor.y+h)
  }
  t.choose(3);assert.equal(t.point(480,270)[0],512)
  const pen=ink.getContext('2d');t.open(bg.getContext('2d'),pen)
  pen.fillStyle='#ff3030';pen.fillRect(0,0,w,h)
  assert.equal(t.side,false)
  assert.equal(t.stops.length,1)
  for(let i=0;i<w;i++)assert.equal(alpha(ink,i,h/2),t.inside(i,h/2)?255:0)
  assert(!bakery.target(b.x-2,b.y))
  assert(!t.inside(w,h/2))
  assert(!t.inside(w/2,-1))
  const handle=t.id==='a'||t.id==='d'
  assert.equal(alpha(ink,w/2,h-4),handle?0:255)
  assert.equal(!!bakery.target(b.x+b.w/2,b.y+t.slope*b.w/2+.99*b.h),!handle)
  assert(t.save(ink))
 }
 assert.equal(db.size,4)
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
   assert.equal(t.slope,t.id==='a'?.5:-.5)
   for(const u of [.1,.45,.9])assert(sample(u,.92)>200)
   if(t.id==='a'||t.id==='d')assert.equal(sample(.5,.975),0)
   assert.equal(sample(.45,-.04),0)
   assert.equal(sample(.45,1.04),0)
  }
 }
 console.log('Mott Haven Bakery 11 · 4 restores, 4 stops, both handles and slopes OK')
})().catch(err=>{console.error(err);process.exitCode=1})
