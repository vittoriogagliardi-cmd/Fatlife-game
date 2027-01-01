// Play 08.7 regression suite. Runs in check.cjs with the production page and a memory-only save.
(()=>{
assert.equal(mode,'pilot')
assert.equal(scene04.state.zoom,2)
assert.equal(scene04.state.density,1)
assert.equal(scene04.people.length,50)
assert.equal(scene04.residents.length,100)
assert.equal(scene04.people.filter(n=>n.way.length>1).length,11)
assert.equal(scene04.state.objects,294)
assert.equal(scene04.state.propSolids,167)
assert.equal(tapeList.length,5)
assert.equal(data.slots.length,6)
const entry=new URLSearchParams(location.search).has('clothing')
assert.equal(shop85,entry?'clothing':false)
if(entry)clothing.close()
const wardrobeKey='fatlife.play08.wardrobe.v1'
const trialKey='fatlife.camerino.06g.looks.v3'
const originalSlots=JSON.stringify(data.slots)
const originalGame=localStorage.getItem(isoKey)
const originalTrial=localStorage.getItem(trialKey)
function finger(x,y,dx=0,dy=0,type='pointerup'){
 const e={pointerId:6,pointerType:'touch',clientX:x,clientY:y,preventDefault(){}}
 cv.onpointerdown(e)
 cv.onpointerup({...e,type,clientX:x+dx,clientY:y+dy})
}
function walk(){
 for(let n=0;n<1500&&scene04.state.path.length;n++)scene04.move(.08)
 assert.equal(scene04.state.path.length,0)
}
function shopFromMap(){
 scene04.key('m');scene04.render()
 assert.ok(scene04.buttons(265,120))
 assert.equal(scene04.state.task,'clothing')
 walk()
 assert.equal(shop85,'clothing')
 assert.ok(Math.abs(scene04.h.x-19.45)<1e-6&&Math.abs(scene04.h.y+21)<1e-6)
 scene04.render()
}
for(let i=0;i<10;i++){
 scene04.jump(i);shopFromMap()
 finger(315,300)
 assert.equal(shop85,false)
 assert.equal(scene04.h.dir,1)
 assert.ok(Math.abs(scene04.h.x-19.45)<1e-6&&Math.abs(scene04.h.y+21)<1e-6)
}
console.log('10 routes into Clothing via map, exit at the entrance')
scene04.front()
scene04.render()
const lcd=document.getElementById('fl-map').face
const sample=()=>Array.from(lcd.getContext('2d').getImageData(85,85,150,150).data).join(',')
const centerDot=()=>Array.from(lcd.getContext('2d').getImageData(160,160,1,1).data)
const firstMap=sample()
assert.deepEqual(centerDot(),[239,38,18,255])
scene04.jump(7);scene04.render()
assert.notEqual(firstMap,sample())
assert.deepEqual(centerDot(),[239,38,18,255])
shopFromMap()
const savedCash=data.cash
data.cash=0
const scratch=canvas(168,232),ink=scratch.getContext('2d',{willReadFrequently:true})
ink.translate(84,211)
let framesChecked=0,looksChecked=0
for(let look=0;look<3;look++){
 finger([550,690,825][look],117)
 assert.equal(clothing.look,look)
 const before=clothing.selection
 finger(320,300,65,0);finger(644,167,0,0,'pointercancel')
 assert.deepEqual(clothing.selection,before)
 assert.equal(shop85,'clothing')
 finger(825,290,60,8)
 assert.equal(clothing.selection[3],(before[3]+2)%3)
 for(let n=0;n<192;n++){
  const choice=[n>>4&3,n>>2&3,n&3,n>>6]
  for(let turn=0;turn<3&&clothing.selection[3]!==choice[3];turn++)finger(878,289)
  for(let row=0;row<3;row++)finger(525+choice[row]*42,[229,305,381][row])
  assert.deepEqual(clothing.selection,choice)
  assert.equal(flBags.state.active,choice[3])
  assert.equal(data.cash,0)
  assert.equal(JSON.stringify(data.slots),originalSlots)
  looksChecked++
  if(batch===-1?n%64!==0:look*3+choice[3]!==batch)continue
  if(n%8===0)releaseMemory()
  clothing.paint()
  for(let d=0;d<8;d++)for(let f=0;f<4;f++){
   ink.clearRect(-84,-211,168,232)
   clothing.draw(ink,{dir:d,walking:f!==0,cycle:f-1})
   const pixels=ink.getImageData(0,0,168,232).data
   let count=0
   for(let j=3;j<pixels.length;j+=4)if(pixels[j]>128)count++
   assert.ok(count>2000,'empty frame '+[look,n,d,f])
   framesChecked++
  }
 }
 // Return to Original, check the last preset, then leave distinct colors on each tab.
 for(let row=0;row<3;row++)finger(525,[229,305,381][row])
 finger(534,168)
 assert.deepEqual(clothing.selection,look?[3,3,3,2]:[0,1,3,2])
 finger(643,168);assert.deepEqual(clothing.selection,[0,0,0,2])
 finger(525+look*42,229)
}
for(let look=0;look<3;look++){
 finger([550,690,825][look],117)
 assert.deepEqual(clothing.selection,[look,0,0,2])
}
assert.equal(framesChecked,batch===-1?288:2048)
console.log(looksChecked,'outfits,',framesChecked,'street frames, color memory, presets, canceled touch, swipe and zero cash')
assert.equal(localStorage.getItem(isoKey),originalGame)
assert.equal(localStorage.getItem(trialKey),originalTrial)
const wardrobe=localStorage.getItem(wardrobeKey)
if(!clothing.fitting)assert.deepEqual(JSON.parse(wardrobe),{look:2,colors:[[0,0,0],[1,0,0],[2,0,0]],bag:2})
else assert.equal(wardrobe,null)
for(let model=0;model<3;model++){
 finger(878,289);finger(315,300)
 assert.equal(shop85,false)
 assert.equal(flBags.state.active,model)
 assert.equal(pouchRect().w,220);assert.equal(pouchRect().h,144)
 scene04.render();showPouch();drawRadio()
 finger(102,441)
 assert.equal(pouch.open,true)
 const {x:ox,y:oy,w,h}=pouchRect()
 assert.equal(w,262);assert.equal(h,145)
 const top=[58,53,42][model]
 showPouch();drawRadio()
 for(let n=0;n<6;n++)assert.deepEqual(flBags.hit(54+22*(n%3),n<3?top:top+25),[52+31*(n%3),n<3?45:77])
 for(let i=0;i<3;i++)assert.deepEqual(flBags.hit(117+7*i,top),[137+13*i,55])
 finger(ox+106,oy+top+48);assert.equal(pouch.caps,true)
 finger(ox+85,oy+51);assert.equal(pouch.caps,false)
 finger(ox+190,oy+top);assert.ok(radio.open)
 for(let i=0;i<5;i++){
  drawRadio()
  const {tab,tray}=radioLayout()
  finger(tab.x+25,tab.y+17);assert.ok(radio.eject)
  drawRadio();finger(tray.x+29+88*i,tray.y+30)
  assert.equal(radio.index,i);assert.equal(radio.eject,false)
 }
 radioToggle();drawRadio();finger(ox+146,oy+top)
 assert.equal(mode,'paint');assert.equal(practice,true)
 captureStroke();drawPoint(area.x+65,area.y+65,true);undoStroke()
 finish('done');assert.equal(mode,'pilot')
 if(model<2)shopFromMap()
}
console.log('Three synchronized bags, all tool zones, Blackbook, undo, five tapes and fixed-center LCD')
data.cash=savedCash
scene04.action('paint');walk()
assert.equal(mode,'paint');assert.ok(shutter)
captureStroke();drawPoint(area.x+40,area.y+40,true);drawPoint(area.x+95,area.y+65,false)
finish('done');assert.equal(mode,'pilot')
if(!clothing.fitting){
 const saved=JSON.parse(localStorage.getItem(isoKey))
 assert.ok(saved.marks.some(m=>m.shutter&&m.id===3))
 assert.equal(saved.bags.cash,savedCash)
 if(originalGame)assert.deepEqual(saved.clothing,JSON.parse(originalGame).clothing)
}else assert.equal(localStorage.getItem(isoKey),originalGame)
for(let direction=0;direction<8;direction++){
 scene04.front()
 const actor=scene04.h,[x,y]=scene04.screen(actor.x,actor.y),angle=direction*Math.PI/4
 pointer85={x:x/2+500*Math.cos(angle),y:y/2+250*Math.sin(angle),driving:true}
 scene04.move(.025)
 assert.equal(actor.dir,direction)
 assert.equal(actor.walking,true)
 assert.ok(Math.abs(Math.hypot(actor.x-4.5,actor.y-1.5)-.025*8/3)<1e-6)
 assert.ok(Math.abs(actor.cycle-.025*8/3*3.4)<1e-6)
 pointer85=null;scene04.move(.025)
 assert.equal(actor.walking,false)
 assert.equal(actor.dir,direction)
}
console.log('Shutter, persistence, eight directions, 8/3 walking speed and stop OK')
})()
