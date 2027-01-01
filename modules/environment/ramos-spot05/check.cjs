// Run from the repository root after node build.mjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {Image,createCanvas}=require('@napi-rs/canvas')
process.chdir('dist')
const code=['bigsal-spot01','freight-spot04','ramos-spot05'].map(name=>
 fs.readFileSync('modules/environment/'+name+'/spot.js','utf8')).join('\n')+'\n;ramos05'
const db=new Map()
async function load(){
 const yard=vm.runInNewContext(code,{Image,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)}})
 await yard.ready
 return yard
}
function alpha(c,x,y){return c.getContext('2d').getImageData(Math.floor(x),Math.floor(y),1,1).data[3]}
;(async()=>{
 const garage=await load(),bg=createCanvas(1024,512)
 assert.equal(garage.surfaces.length,3)
 for(const t of garage.surfaces){
  const b=t.face,{w,h}=t.editor,ink=createCanvas(w,h)
  assert.equal(t.saved,null)
  assert.equal(t.art.naturalWidth,1024)
  for(const [j,stop] of t.stops.entries()){
   const job='ramos'+t.id+j,delta=(j+.5)*b.w/t.stops.length
   assert.equal(garage.nearest(...stop),job)
   assert.equal(garage.target(b.x+delta,b.y+(t.side?-.5:.5)*delta+b.h*.55),job)
   assert.equal(garage.lookup(job).t,t)
   t.choose(j)
   const [u,v]=t.point(480,270)
   assert(u>=t.editor.x&&u<t.editor.x+w&&v>=t.editor.y&&v<t.editor.y+h)
  }
  t.choose(3);assert.equal(t.point(480,270)[0],512)
  const pen=ink.getContext('2d')
  t.open(bg.getContext('2d'),pen)
  pen.fillStyle='#ff3030';pen.fillRect(0,0,w,h)
  for(let i=0;i<w;i++)assert.equal(alpha(ink,i,h*.65),255)
  if(t.id==='a')assert.equal(alpha(ink,w/2,h-2),0)
  if(t.id==='b')assert.equal(alpha(ink,845,105),0)
  assert(t.save(ink))
 }
 assert.equal(db.size,3)
 const restored=await load(),p=restored.overlay,b=p.box
 assert(p.saved)
 const c=createCanvas(Math.ceil(b.w*4/3),Math.ceil(b.h*4/3))
 p.project(c,{el:bg,l:b.x,t:b.y,ox:0,oy:0,layer:b},createCanvas)
 for(const t of restored.surfaces){
  assert.equal(t.saved.naturalWidth,t.editor.w)
  const f=t.face
  function sample(u,v){
   return alpha(c,(f.x-b.x+u*f.w)*c.width/b.w,
     (f.y-b.y+v*f.h+u*f.w*(t.side?-.5:.5))*c.height/b.h)
  }
  for(const u of [.1,.45,.9])assert(sample(u,.6)>200)
  if(t.id==='b')assert.equal(sample(.87,.4),0)
  if(t.id==='a')assert.equal(sample(.5,.97),0)
  if(t.id==='c'){
   assert.equal(f.w*4/3,864);assert.equal(f.h*4/3,272)
   assert.equal(sample(.5,-.05),0);assert.equal(sample(.5,1.05),0)
  }
 }
 const events=[],step=n=>{for(let i=0;i<n;i++){
  const e=garage.tick(.05)
  if(e)events.push(e)
 }}
 garage.begin();step(124);assert(garage.pose.ladder)
 step(60);assert.equal(garage.phase,'edit')
 garage.leave();step(10);assert.equal(garage.phase,'view')
 step(240);assert.equal(garage.pose,null)
 assert.deepEqual(events,['paint','street'])
 garage.begin();step(85);garage.reverse();step(100)
 assert.equal(garage.pose,null)
 console.log('Ramos 05 · three PNGs, five stops, masks, projection, ladder and return OK')
})().catch(err=>{console.error(err);process.exitCode=1})
