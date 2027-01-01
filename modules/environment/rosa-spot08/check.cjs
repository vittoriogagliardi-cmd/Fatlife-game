// Run from the repository root after node build.mjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {Image,createCanvas}=require('@napi-rs/canvas')
process.chdir('dist')
const code=['bigsal-spot01','freight-spot04','rosa-spot08'].map(name=>
 fs.readFileSync('modules/environment/'+name+'/spot.js','utf8')).join('\n')+'\n;rosa08'
const db=new Map()
async function load(){
 const rosa=vm.runInNewContext(code,{Image,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)}})
 await rosa.ready
 return rosa
}
function alpha(c,x,y){return c.getContext('2d').getImageData(Math.floor(x),Math.floor(y),1,1).data[3]}
;(async()=>{
 const rosa=await load()
 const bg=createCanvas(1024,512)
 assert.equal(rosa.surfaces.length,4)
 for(const t of rosa.surfaces){
  const b=t.face,{w,h}=t.editor,ink=createCanvas(w,h)
  assert.equal(t.saved,null)
  assert.equal(t.art.naturalWidth,1024)
  for(const [j,stop] of t.stops.entries()){
   const job='rosa'+t.id+j,delta=(j+.5)*b.w/t.stops.length
   assert.equal(rosa.nearest(...stop),job)
   assert.equal(rosa.target(b.x+delta,b.y+t.slope*delta+b.h*.55),job)
   assert.equal(rosa.lookup(job).t,t)
   t.choose(j)
   const [u,v]=t.point(480,270)
   assert(u>=t.editor.x&&u<t.editor.x+w&&v>=t.editor.y&&v<t.editor.y+h)
  }
  t.choose(3);assert.equal(t.point(480,270)[0],512)
  const pen=ink.getContext('2d');t.open(bg.getContext('2d'),pen)
  pen.fillStyle='#ff3030';pen.fillRect(0,0,w,h)
  assert.equal(t.side,t.id==='d')
  assert.equal(t.stops.length,t.side?3:1)
  for(let i=0;i<w;i++)assert.equal(alpha(ink,i,h/2),t.inside(i,h/2)?255:0)
  if(t.id==='a'){
   assert.equal(alpha(ink,400,310),0)
   assert.equal(alpha(ink,330,310),255)
   assert(!rosa.target(b.x+.72*b.w,b.y+t.slope*.72*b.w+.95*b.h))
  }
  assert(t.save(ink))
 }
 assert.equal(db.size,4)
 const restored=await load(),p=restored.overlay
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
  for(const u of [.1,.45,.9])assert(sample(u,.92)>200)
  if(t.id==='a')assert.equal(sample(.72,.95),0)
 }
 assert.equal(rosa.lookup('rosac1'),undefined)
 assert.equal(rosa.lookup('tony0'),undefined)
 console.log('Rosa’s 08 · four PNGs, six stops, padlock mask, front and alley projections OK')
})().catch(err=>{console.error(err);process.exitCode=1})
