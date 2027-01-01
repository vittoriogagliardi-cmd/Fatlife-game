// Run from the repository root after node build.mjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {Image,createCanvas}=require('@napi-rs/canvas')
process.chdir('dist')
const code=['bigsal-spot01','handball-spot09'].map(name=>
 fs.readFileSync('modules/environment/'+name+'/spot.js','utf8')).join('\n')+'\n;handball09'
const db=new Map()
async function load(){
 const t=vm.runInNewContext(code,{Image,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)}})
 await t.ready
 return t
}
;(async()=>{
 const t=await load(),f=t.face,{w,h}=t.editor
 const ink=createCanvas(w,h),pen=ink.getContext('2d'),bg=createCanvas(...t.boardSize)
 assert.equal(t.saved,null)
 assert.equal(t.art.naturalWidth,bg.width)
 assert.equal(t.art.naturalHeight,bg.height)
 const section=(x,y)=>t.section(f.x+x*.75,f.y+(y+x*.5)*.75)
 for(const [j,stop] of t.stops.entries()){
  assert.equal(t.nearest(...stop),'hoops'+j)
  t.choose(j)
  const [u,v]=t.point(480,270)
  assert.equal(section(u*1989/w,(v-26)*235/h),j)
 }
 for(const [x,j] of [[-1,-1],[0,0],[592,0],[593,1],[1246,1],[1247,2],[1988,2],[1989,-1]]){
  assert.equal(section(x,132),j)
  assert.equal(section(x,-1),-1)
  assert.equal(section(x,236),-1)
 }
 t.choose(3)
 assert(Math.abs(t.point(480,270)[0]-w/2)<.01)
 t.open(bg.getContext('2d'),pen)
 pen.fillStyle='#ff3030';pen.fillRect(0,0,w,h)
 assert(t.save(ink));assert.equal(db.size,1)
 const restored=await load(),b=t.box
 assert.equal(restored.saved.naturalWidth,w)
 const c=createCanvas(1989,1230)
 restored.project(c,{el:bg,l:b.x,t:b.y,ox:0,oy:0,layer:b},createCanvas)
 const pixels=c.getContext('2d').getImageData(0,0,c.width,c.height).data
 const alpha=(x,y)=>pixels[4*(x+c.width*Math.floor(y+x*.5))+3]
 for(let x=2;x<1987;x++){
  assert.equal(alpha(x,117),255)
  if(x>=5)assert.equal(alpha(x,-2),0)
  if(x<1986)assert.equal(alpha(x,237),0)
 }
 console.log('Handball 09 · three stops, boundaries, continuous opaque sign coverage, single PNG restore OK')
})().catch(err=>{console.error(err);process.exitCode=1})
