// From the repository root, run node build.mjs first.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {Image,createCanvas,loadImage}=require('@napi-rs/canvas')
process.chdir('dist')
const code=['bigsal-spot01','van-spot19'].map(d=>fs.readFileSync('modules/environment/'+d+'/spot.js','utf8')).join('\n')+'\n;van19'
const db=new Map()
async function load(){
 const t=vm.runInNewContext(code,{Image,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)}})
 await t.ready
 return t
}
;(async()=>{
 const v=await load(),{w,h,x,y}=v.editor
 assert(!v.saved)
 const bg=createCanvas(...v.boardSize),layer=createCanvas(w,h),pen=layer.getContext('2d')
 assert.equal(v.art.naturalWidth,bg.width);assert.equal(v.art.naturalHeight,bg.height)
 for(const [j,stop] of v.stops.entries()){
  assert.equal(v.nearest(...stop),'van'+j)
  v.choose(j)
  const [a,b]=v.point(480,270)
  assert(v.inside(a-x,b-y))
 }
 v.open(bg.getContext('2d'),pen)
 pen.fillStyle='#ff3030';pen.fillRect(0,0,w,h)
 for(const [u,t,on] of [[450,200,false],[600,395,false],[469,323,false],[1690,508,false],
  [1350,715,false],[450,535,true],[670,536,true],[700,536,true],[1200,350,true],[1650,677,true]]){
  assert.equal(v.inside(u-x,t-y),on)
  assert.equal(pen.getImageData(u-x,t-y,1,1).data[3],on?255:0)
 }
 assert(v.save(layer));assert.equal(db.size,1)
 const restored=await load()
 assert.equal(restored.saved.naturalWidth,w);assert.equal(restored.saved.naturalHeight,h)
 const van=await loadImage('play084/van.webp'),c=createCanvas(960,800),g=c.getContext('2d')
 const render=()=>{g.clearRect(0,0,960,800);restored.draw(g,0,0,van,createCanvas)}
 render()
 const pixels=g.getImageData(0,0,960,800).data
 const alpha=(a,b)=>pixels[((385+Math.floor(b-a/2))*960+330+a)*4+3]
 for(const [a,b,k] of [[150,155,0],[198,158,1],[210,160,1],[405,100,1],[370,85,1],[470,185,1],
  [130,80],[110,119],[180,120],[490,149],[397,189],[110,190],[332,25],[505,100]]){
  const job=restored.target(330+a,385+b-a/2)
  assert.equal(job,k===undefined?undefined:'van'+k)
  assert.equal(alpha(a,b)>195,k!==undefined,[a,b,alpha(a,b)].join(','))
 }
 for(let a=102;a<461;a++)assert(alpha(a,150)>190,'seam '+a)
 // Replacing a saved layer invalidates only the vehicle paint cache.
 const replacement=createCanvas(w,h),q=replacement.getContext('2d')
 restored.open(bg.getContext('2d'),q)
 q.clearRect(0,0,w,h);q.fillRect(330,430,200,40)
 restored.save(replacement);render()
 assert(g.getImageData(528,435,1,1).data[3]>190)
 assert(!g.getImageData(735,282,1,1).data[3])
 console.log('Van 19 · two stops, one saved PNG, crossing stroke, mirror, handle, window, tail light, wheels and projection cache OK')
})().catch(err=>{console.error(err);process.exitCode=1})
