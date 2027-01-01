// Run from the repository root after node build.mjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {Image,createCanvas}=require('@napi-rs/canvas')
process.chdir('dist')
const code=['bigsal-spot01','freight-spot04'].map(name=>
 fs.readFileSync('modules/environment/'+name+'/spot.js','utf8')).join('\n')+'\n;freight04'
const db=new Map()
async function load(){
 const yard=vm.runInNewContext(code,{Image,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)}})
 await yard.ready
 return yard
}
function alpha(c,x,y){return c.getContext('2d').getImageData(Math.floor(x),Math.floor(y),1,1).data[3]}
;(async()=>{
 const yard=await load()
 const bg=createCanvas(1024,512)
 assert.equal(yard.surfaces.length,6)
 for(const t of yard.surfaces){
  const b=t.face,{w,h}=t.editor,ink=createCanvas(w,h)
  assert.equal(t.saved,null)
  assert.equal(t.art.naturalWidth,1024)
  for(const [j,stop] of t.stops.entries()){
   const job='yard'+t.id+j,delta=(j+.5)*b.w/t.stops.length
   assert.equal(yard.nearest(...stop),job)
   assert.equal(yard.target(b.x+delta,b.y+(t.side?-.5:.5)*delta+b.h*.55),job)
   assert.equal(yard.lookup(job).t,t)
   t.choose(j)
   const [u,v]=t.point(480,270)
   assert(u>=t.editor.x&&u<t.editor.x+w&&v>=t.editor.y&&v<t.editor.y+h)
  }
  t.choose(3);assert.equal(t.point(480,270)[0],512)
  const pen=ink.getContext('2d');t.open(bg.getContext('2d'),pen)
  pen.fillStyle='#ff3030';pen.fillRect(0,0,w,h)
  for(let i=0;i<w;i++)assert.equal(alpha(ink,i,h/2),255)
  if(!t.side)assert.equal(alpha(ink,w/2,h-2),0)
  if(t.id==='c')assert.equal(alpha(ink,505,52),0)
  assert(t.save(ink))
 }
 assert.equal(db.size,6)
 const restored=await load()
 for(const [i,p] of restored.overlays.entries()){
  assert(p.saved)
  const b=p.box,c=createCanvas(Math.ceil(b.w*4/3),Math.ceil(b.h*4/3))
  p.project(c,{el:bg,l:b.x,t:b.y,ox:0,oy:0,layer:b},createCanvas)
  for(const t of restored.surfaces.slice(i?0:3,i?3:6)){
   assert.equal(t.saved.naturalWidth,t.editor.w)
   const f=t.face
   function sample(u,v){
    return alpha(c,(f.x-b.x+u*f.w)*c.width/b.w,
      (f.y-b.y+v*f.h+u*f.w*(t.side?-.5:.5))*c.height/b.h)
   }
   for(const u of [.1,.45,.9])assert(sample(u,.6)>200)
   if(t.id==='c')assert.equal(sample(.72,.15),0)
   if(!t.side)assert.equal(sample(.5,.97),0)
  }
 }
 console.log('Freight Yard 04 · 6 restores, 10 approach points, hardware masks, both building overlays OK')
})().catch(err=>{console.error(err);process.exitCode=1})
