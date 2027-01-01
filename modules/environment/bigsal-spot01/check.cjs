// Run from the repository root after node build.mjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {createCanvas,Image}=require('@napi-rs/canvas')
const dir='dist/modules/environment/bigsal-spot01/'
const code=fs.readFileSync(dir+'spot.js','utf8')+'\nsalSpot01'
const db=new Map()
function load(){
 return vm.runInNewContext(code,{Image,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)}})
}
process.chdir('dist')
async function test(){
 // Reload is the only navigation that skips PNG restore. Exercise the
 // older navigation API too, and leave the isolated fitting room alone.
 const existing='fatlife.test.play08.bigsal.front.01'
 for(const [performance,search,reset] of [
  [{getEntriesByType:()=>[{type:'reload'}]},'?spot=sal',true],
  [{getEntriesByType:()=>[{type:'back_forward'}]},'',false],
  [{getEntriesByType:()=>[{type:'navigate'}],navigation:{type:1}},'',false],
  [{getEntriesByType:()=>[],navigation:{type:1}},'',true],
  [{navigation:{type:1}},'?clothing=test',false],
  [undefined,'',false]
 ]){
  const reads=[]
  const context={performance,location:{search},URLSearchParams,Image,localStorage:{getItem(k){reads.push(k);return null}}}
  const [tile,keys]=vm.runInNewContext(code+';[salSpot01,reloadedSpotKeys]',context)
  await tile.ready
  assert.deepEqual(reads,reset?[]:[existing])
  assert.deepEqual(Array.from(keys||[]),reset?[existing]:[])
 }
 // Model browser load events independently of the native Canvas decoder.
 const wait=vm.runInNewContext(code.split('const salSpot01=')[0]+';waitForGameImage',{EventTarget})
 const cached=Object.assign(new EventTarget(),{complete:true,naturalWidth:960,naturalHeight:540})
 await wait(cached)
 const pending=Object.assign(new EventTarget(),{complete:false,src:'wall.webp'})
 const ready=wait(pending)
 Object.assign(pending,{complete:true,naturalWidth:960,naturalHeight:540})
 pending.dispatchEvent(new Event('load'))
 await ready
 const missing=Object.assign(new EventTarget(),{complete:false,src:'missing.webp'})
 const failed=wait(missing)
 missing.dispatchEvent(new Event('error'))
 await assert.rejects(failed,/missing\.webp/)
 missing.complete=true
 await assert.rejects(wait(missing),/missing\.webp/)
 const spot=load()
 await spot.ready
 assert.equal(spot.saved,null)
 const {x,y,w,h}=spot.box
 assert(spot.hit(x+92,y+97))
 for(const [a,b] of [[x-1,y],[x+w+1,y+120],[x+10,y+180],[x+w-2,y+h-5]])assert(!spot.hit(a,b))
 const ink=createCanvas(809,461),pen=ink.getContext('2d'),board=createCanvas(960,540)
 spot.open(board.getContext('2d'),pen)
 pen.fillStyle='#ff4026'
 pen.fillRect(0,0,809,461)
 assert.equal(pen.getImageData(790,440,1,1).data[3],0)
 assert.equal(pen.getImageData(400,440,1,1).data[3],255)
 assert(spot.save(ink))
 const reopened=load()
 await reopened.ready
 assert.equal(reopened.saved.naturalWidth,809)
 const out=createCanvas(258,336)
 reopened.project(out,{el:board,l:x,t:y,ox:0,oy:0,layer:{w,h}},createCanvas)
 const alpha=(x,y)=>out.getContext('2d').getImageData(x,y,1,1).data[3]
 assert(alpha(10,25)>180&&alpha(248,170)>180)
 assert.equal(alpha(240,10)+alpha(10,320)+alpha(249,317),0)
 console.log('Big Sal 01 · hit area, clip, PNG restore, slope and corner OK')
}
test().catch(error=>{console.error(error);process.exitCode=1})
