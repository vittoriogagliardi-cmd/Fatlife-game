// Run from the repository root after node build.mjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {Image,createCanvas}=require('@napi-rs/canvas')
process.chdir('dist')
const code=['bigsal-spot01','freight-spot04','willow-spot16'].map(name=>
 fs.readFileSync('modules/environment/'+name+'/spot.js','utf8')).join('\n')+'\n;willow16'
const db=new Map()
async function load(){
 const willow=vm.runInNewContext(code,{Image,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)}})
 await willow.ready
 return willow
}
function alpha(c,x,y){return c.getContext('2d').getImageData(Math.floor(x),Math.floor(y),1,1).data[3]}
;(async()=>{
 const willow=await load()
 const bg=createCanvas(1024,512)
 assert.equal(willow.surfaces.length,3)
 for(const t of willow.surfaces){
  const b=t.face,{w,h}=t.editor,ink=createCanvas(w,h)
  assert.equal(t.saved,null)
  assert.equal(t.editor.x+w<=1024&&t.editor.y+h<=512,true)
  const [x0,y0]={a:[953,557],b:[1416,1018.5],c:[1716,1172.5]}[t.id]
  assert(Math.abs(b.x*4/3+304.96-x0)<.01)
  assert(Math.abs(b.y*4/3+4480.08-y0)<.01)
  assert.equal(t.art.naturalWidth,1024)
  for(const [j,stop] of t.stops.entries()){
   const job='willow'+t.id,delta=(j+.5)*b.w/t.stops.length
   assert.equal(willow.nearest(...stop),job)
   assert.equal(willow.target(b.x+delta,b.y+t.slope*delta+b.h*.16),t)
   assert.equal(willow.lookup(job),t)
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
  assert(!willow.target(b.x-2,b.y))
  assert(!t.inside(w,h/2))
  assert(!t.inside(w/2,-1))
  if(t.id==='a'){
   for(const [x,y] of [[320,275],[800,180]]){
    assert(!t.inside(x,y));assert.equal(alpha(ink,x,y),0)
   }
   for(const [x,y] of [[90,131],[190,88]])assert(!willow.target(b.x+x*.75,b.y+(x*.5+y)*.75))
  }
  for(const [u,v,ok] of [[.02,.97,true],[.13,.97,true],[.02,.88,true],[.5,.12,true],[.9,.05,true]]){
   assert.equal(alpha(ink,w*u,h*v),ok?255:0)
   assert.equal(!!willow.target(b.x+b.w*u,b.y+t.slope*b.w*u+v*b.h),ok)
  }
  for(const v of [-.04,1.04])assert(!willow.target(b.x+b.w/2,b.y+t.slope*b.w/2+v*b.h))
  assert(t.save(ink))
 }
 assert.equal(db.size,3)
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
   assert.equal(t.slope,t.id==='c'?-.5:.5)
   for(const u of [.1,.45,.9])assert(sample(u,.92)>200)
   assert(sample(.02,.97)>200)
   assert(sample(.15,.97)>200)
   if(t.id==='a'){
    assert.equal(sample(90/226,131/240),0)
    assert.equal(sample(190/226,88/240),0)
    assert(sample(159/226,107/240)>200)
    assert(sample(190/226,160/240)>200)
   }
   if(t.id==='c'){
    assert.equal(sample(506/604,25/38),0)
    assert(sample(506/604,6/38)>200)
    const reopened=createCanvas(t.editor.w,t.editor.h)
    t.open(bg.getContext("2d"),reopened.getContext("2d"))
    assert(alpha(reopened,t.editor.w*506/604,t.editor.h*25/38)>200)
   }
   for(let i=2;i<99;i++)assert(sample(i/100,.1)>200)
   assert.equal(sample(.45,-.04),0)
   assert.equal(sample(.45,1.04),0)
  }
 }
 console.log('Willow 16 · 3 restores, 3 stops, plaque, lamp, swing and both slopes OK')
})().catch(err=>{console.error(err);process.exitCode=1})
