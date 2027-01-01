const fs=require('fs'), assert=require('node:assert/strict'),{createCanvas,loadImage}=require('@napi-rs/canvas')
const dir=__dirname+'/'
;(async()=>{
 const s=new Function(fs.readFileSync(dir+'counter.js','utf8')+';return spray24')(),board=createCanvas(960,540)
 const art=await Promise.all(['front','top','sal'].map(x=>loadImage(dir+x+'.png')))
 const legacy=[1501,1602,7745,7765,2110,7722]
 assert.deepEqual(s.restore(legacy),s.initial)
 for(let i=0;i<6;i++)assert.equal(s.initial[s.restoreHue({sprayCodes:legacy,hue:i})],legacy[i])
 for(let i=0;i<8;i++)assert.equal(s.restoreHue({sprayCodes:s.initial,hue:i}),i)
 for(const arr of [[3107,7738,1602,1501,7756,2110],[7738,7734,2011,3106,3107,1901],[3107,1901,2008,2002,7722,7738]]){
  const dest=s.restore(arr)
  assert.equal(new Set(dest).size,8)
  assert.deepEqual([...dest.slice(0,3),...dest.slice(4,7)],arr)
  assert.deepEqual(s.restore(dest),dest)
 }
 const bag=s.initial.slice();let changes=0,exit=0
 const {PNG}=require('pngjs')
 function read(path){const b=PNG.sync.read(fs.readFileSync(dir+path)),cv=createCanvas(b.width,b.height),g=cv.getContext('2d'),im=g.createImageData(b.width,b.height);im.data.set(b.data);g.putImageData(im,0,0);return cv}
 const inv=new Function(fs.readFileSync(dir+'../../characters/clothing/writer-00/inventory.js','utf8')+';return singleMarker')()
 const state={marker:0},kit={canvas:createCanvas,stand:read('stand.png'),markers:read('../marker/master.png'),drawMarker:inv.draw,current:()=>state,selectMarker:v=>state.marker=v}
 const shop=s.shop(board,...art,bag,()=>changes++,()=>exit++,kit)
 function tap(x,y){shop.down(1,x,y);shop.up(1,x,y)}
 for(let i=0;i<24;i++){
  const n=s.items[i].number
  for(let j=0;j<8;j++){
   bag.splice(0,8,...s.items.filter(t=>t.number!==n).slice(0,8).map(t=>t.number))
   shop.open(0)
   tap(319.5+i%12*43,i<12?222:368);tap(332+64*j,498)
   assert.equal(bag[j],n);assert.equal(new Set(bag).size,8)
   tap(920,34)
  }
 }
 assert.equal(changes,192);assert.equal(exit,192);console.log(changes+' color x slot tests passed')
})()
