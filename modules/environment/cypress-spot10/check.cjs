// Run from the repository root after node build.mjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {Image,createCanvas}=require('@napi-rs/canvas')
process.chdir('dist')
const code=['bigsal-spot01','freight-spot04','cypress-spot10'].map(name=>
 fs.readFileSync('modules/environment/'+name+'/spot.js','utf8')).join('\n')+'\n;cypress10'
const db=new Map()
async function load(){
 const cypress=vm.runInNewContext(code,{Image,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)}})
 await cypress.ready
 return cypress
}
function alpha(c,x,y){return c.getContext('2d').getImageData(Math.floor(x),Math.floor(y),1,1).data[3]}
;(async()=>{
 const cypress=await load()
 const bg=createCanvas(1024,512)
 assert.equal(cypress.surfaces.length,6)
 for(const t of cypress.surfaces){
  const b=t.face,{w,h}=t.editor,ink=createCanvas(w,h)
  assert.equal(t.saved,null)
  assert.equal(t.art.naturalWidth,1024)
  for(const [j,stop] of t.stops.entries()){
   const job='cypress'+t.id,delta=(j+.5)*b.w/t.stops.length
   assert.equal(cypress.nearest(...stop),job)
   assert.equal(cypress.target(b.x+delta,b.y+t.slope*delta+b.h*.55),t)
   assert.equal(cypress.lookup(job),t)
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
  assert(!cypress.target(b.x-2,b.y))
  assert(!t.inside(w,h/2))
  assert(!t.inside(w/2,-1))
  assert(t.save(ink))
 }
 assert.equal(db.size,6)
 const restored=await load()
 for(const [i,p] of restored.overlays.entries()){
  assert(p.saved)
  const b=p.box,c=createCanvas(Math.ceil(b.w*4/3),Math.ceil(b.h*4/3))
  p.project(c,{el:bg,l:b.x,t:b.y,ox:0,oy:0,layer:b},createCanvas)
  for(const t of restored.surfaces.slice(i*3,i*3+3)){
   assert.equal(t.saved.naturalWidth,t.editor.w)
   const f=t.face
   function sample(u,v){
    return alpha(c,(f.x-b.x+u*f.w)*c.width/b.w,
      (f.y-b.y+v*f.h+u*f.w*t.slope)*c.height/b.h)
   }
   assert.equal(t.piece,i)
   for(const u of [.1,.45,.9])assert(sample(u,.92)>200)
   assert.equal(sample(.45,-.04),0)
   assert.equal(sample(.45,1.04),0)
  }
 }
 console.log('Cypress Court 10 · 6 restores, 6 stops, both wings and slopes OK')
})().catch(err=>{console.error(err);process.exitCode=1})
