// Run from the repository root after node build.mjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {Image,createCanvas}=require('@napi-rs/canvas')
process.chdir('dist')
const code=['bigsal-spot01','freight-spot04','plumbing-spot13'].map(name=>
 fs.readFileSync('modules/environment/'+name+'/spot.js','utf8')).join('\n')+'\n;plumbing13'
const db=new Map()
async function load(){
 const plumbing=vm.runInNewContext(code,{Image,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)}})
 await plumbing.ready
 return plumbing
}
function alpha(c,x,y){return c.getContext('2d').getImageData(Math.floor(x),Math.floor(y),1,1).data[3]}
;(async()=>{
 const plumbing=await load()
 const bg=createCanvas(1024,512)
 assert.equal(plumbing.surfaces.length,2)
 for(const t of plumbing.surfaces){
  const b=t.face,{w,h}=t.editor,ink=createCanvas(w,h)
  assert.equal(t.saved,null)
  assert.equal(t.art.naturalWidth,1024)
  for(const [j,stop] of t.stops.entries()){
   const job='plumbing'+t.id,delta=(j+.5)*b.w/t.stops.length
   assert.equal(plumbing.nearest(...stop),job)
   assert.equal(plumbing.target(b.x+delta,b.y+t.slope*delta+b.h*.55),t)
   assert.equal(plumbing.lookup(job),t)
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
  assert(!plumbing.target(b.x-2,b.y))
  assert(!t.inside(w,h/2))
  assert(!t.inside(w/2,-1))
  for(const [u,v,ok] of [[.02,.97,false],[.13,.97,true],[.02,.88,true],[.5,.5,true],[.9,.05,true]]){
   assert.equal(alpha(ink,w*u,h*v),ok?255:0)
   assert.equal(!!plumbing.target(b.x+b.w*u,b.y+t.slope*b.w*u+v*b.h),ok)
  }
  for(const v of [-.04,1.04])assert(!plumbing.target(b.x+b.w/2,b.y+t.slope*b.w/2+v*b.h))
  assert(t.save(ink))
 }
 assert.equal(db.size,2)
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
   assert.equal(t.slope,-.5)
   for(const u of [.1,.45,.9])assert(sample(u,.92)>200)
   assert.equal(sample(.02,.97),0)
   assert(sample(.15,.97)>200)
   for(let i=2;i<99;i++)assert(sample(i/100,.5)>200)
   assert.equal(sample(.45,-.04),0)
   assert.equal(sample(.45,1.04),0)
  }
 }
 console.log('Bronx Plumbing Supply 13 · 2 restores, both stops, stone returns and projections OK')
})().catch(err=>{console.error(err);process.exitCode=1})
