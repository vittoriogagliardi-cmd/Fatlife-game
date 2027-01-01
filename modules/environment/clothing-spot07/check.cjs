// Run from the repository root after node build.mjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {Image,createCanvas}=require('@napi-rs/canvas')
process.chdir('dist')
const code=['bigsal-spot01','clothing-spot07'].map(name=>
 fs.readFileSync('modules/environment/'+name+'/spot.js','utf8')).join('\n')+'\n;tony07'
const db=new Map()
async function load(){
 const t=vm.runInNewContext(code,{Image,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)}})
 await t.ready
 return t
}
function alpha(c,x,y){return c.getContext('2d').getImageData(Math.floor(x),Math.floor(y),1,1).data[3]}
;(async()=>{
 const t=await load(),f=t.face,{w,h}=t.editor
 const ink=createCanvas(w,h),pen=ink.getContext('2d'),bg=createCanvas(...t.boardSize)
 assert.equal(t.saved,null)
 assert.equal(t.art.naturalWidth,bg.width)
 assert.equal(t.art.naturalHeight,bg.height)
 for(const [j,stop] of t.stops.entries()){
  assert.equal(t.nearest(...stop),'tony'+j)
  t.choose(j)
  const [x,y]=t.point(480,380)
  assert(t.inside(x-t.editor.x,y-t.editor.y))
 }
 t.choose(2)
 assert.equal(t.point(480,270)[0],750)
 t.open(bg.getContext('2d'),pen)
 pen.fillStyle='#ff3030';pen.fillRect(0,0,w,h)
 assert(t.save(ink));assert.equal(db.size,1)
 const restored=await load(),b=t.box
 assert.equal(restored.saved.naturalWidth,w)
 const c=createCanvas(b.w*4/3,b.h*4/3)
 restored.project(c,{el:bg,l:b.x,t:b.y,ox:0,oy:0,layer:b},createCanvas)
 for(const [x,y,job] of [[30,150,0],[259,150,0],[278,150],[303,150,1],[440,150,1],
   [382,255],[395,29],[30,261],[301,255,1],[460,255,1]]){
  const u=f.x+x*.75,v=f.y+(y-x*.5)*.75
  const on=job!==undefined
  assert.equal(t.target(u,v),on?'tony'+job:undefined)
  assert.equal(alpha(ink,x*3,y*3)>0,on)
  assert.equal(alpha(c,(u-b.x)*4/3,(v-b.y)*4/3)>200,on)
 }
 console.log('Clothing 07 · two stops, single PNG restore, rails, padlock, lintel and projection OK')
})().catch(err=>{console.error(err);process.exitCode=1})
