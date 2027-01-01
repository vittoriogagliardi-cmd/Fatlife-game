// From the repository root, after node build.mjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {createCanvas,Image}=require('@napi-rs/canvas')
process.chdir('dist')
const code=['bigsal-spot01','rivera-spot02','nino-spot03'].map(name=>
 fs.readFileSync('modules/environment/'+name+'/spot.js','utf8')).join('\n')+'\n;[salSpot01,riveraSpot02,ninoSpot03]'
const db=new Map()
async function load(){
 const spots=vm.runInNewContext(code,{Image,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)}})
 await Promise.all(spots.map(s=>s.ready))
 return spots
}
;(async()=>{
 const [,,n]=await load()
 const {x,y,w,h}=n.box
 const section=(u,v)=>n.section(x+w*u/2400,y+w*(1-u/2400)/2+v*(h-w/2)/440)
 for(let i=0;i<3;i++){
  n.choose(i)
  assert.equal(section(i*800+400,90),i)
  const [u,v]=n.point(480,224)
  assert.equal(u,480+i*720)
  assert.equal(v,190)
 }
 n.choose(3)
 assert.equal(n.point(480,222)[0],1200)
 const bg=createCanvas(2400,540),ink=createCanvas(n.editor.w,n.editor.h),pen=ink.getContext('2d')
 n.open(bg.getContext('2d'),pen)
 pen.fillRect(0,0,2400,440)
 const alpha=(canvas,u,v)=>canvas.getContext('2d').getImageData(u,v,1,1).data[3]
 for(const [u,v] of [[1890,290],[1960,310],[2150,204],[2350,80]]){
  assert.equal(section(u,v),-1)
  assert.equal(alpha(ink,u,v),0)
 }
 assert(n.save(ink))
 const [sal,rivera,again]=await load()
 assert.equal(sal.saved,null)
 assert.equal(rivera.saved,null)
 assert.equal(again.saved.naturalWidth,2400)
 const wall=createCanvas(1647,1155)
 again.project(wall,{el:bg,l:x,t:y,ox:0,oy:0,layer:{w,h}},createCanvas)
 for(let i=2;i<1598;i++)assert(alpha(wall,i,Math.round(880-i/2))>200)
 for(const [u,v] of [[50,80],[1400,930],[1613,118]])assert.equal(alpha(wall,u,v),0)
 console.log('Nino 03 · three zones, full view, masks, side projection and restore OK')
})().catch(err=>{console.error(err);process.exitCode=1})
