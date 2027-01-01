// From the repository root, after node build.mjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {createCanvas,Image}=require('@napi-rs/canvas')
process.chdir('dist')
const code=['bigsal-spot01','rivera-spot02'].map(name=>
 fs.readFileSync('modules/environment/'+name+'/spot.js','utf8')).join('\n')+'\n;[salSpot01,riveraSpot02]'
const db=new Map()
async function load(){
 const spots=vm.runInNewContext(code,{Image,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)}})
 await Promise.all(spots.map(s=>s.ready))
 return spots
}
;(async()=>{
 const [,r]=await load()
 const {x,y,w,h}=r.box
 assert(!r.saved)
 for(const u of [25,203,312])assert(r.hit(x+u,y+u/2+92))
 for(const [u,v] of [[-1,4],[352,100],[330,5],[197,179],[215,182]])assert(!r.hit(x+u,y+u/2+v))
 const board=createCanvas(960,540),ink=createCanvas(r.editor.w,r.editor.h),pen=ink.getContext('2d')
 r.open(board.getContext('2d'),pen)
 pen.fillStyle='#ff4026'
 pen.fillRect(0,0,ink.width,ink.height)
 const alpha=(canvas,u,v)=>canvas.getContext('2d').getImageData(u,v,1,1).data[3]
 assert.equal(alpha(ink,801,8)+alpha(ink,477,419),0)
 for(let i=0;i<ink.width;i++)assert.equal(alpha(ink,i,200),255)
 assert(r.save(ink))
 const [sal,rivera]=await load()
 assert.equal(sal.saved,null)
 assert.equal(rivera.saved.naturalWidth,851)
 const wall=createCanvas(468,476)
 rivera.project(wall,{el:board,l:x,t:y,ox:0,oy:0,layer:{w,h}},createCanvas)
 for(let i=1;i<467;i++)assert(alpha(wall,i,Math.round(115+i*.5))>200)
 for(const [u,v] of [[14,300],[430,150],[450,226],[261,368]])assert.equal(alpha(wall,u,v),0)
 console.log('Rivera 02 · continuous stroke, masks, projection, independent restore OK')
})().catch(err=>{console.error(err);process.exitCode=1})
