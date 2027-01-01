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
assert.equal(data.slots.length,8)
const picked=singleMarker.choose(new URLSearchParams(location.search).get('marker'),null)
assert.equal(data.nib,picked)
assert.equal(singleMarker.choose(null,'uni'),2)
assert.equal(singleMarker.choose('bad','mini'),1)
assert.equal(singleMarker.choose('mop','mini'),3)
assert.equal(singleMarker.choose(null,null),0)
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
 const closed=pouchRect()
 assert.equal(closed.w,262);assert.equal(closed.h,145)
 assert.equal(pouchDown(9,closed.x+1,closed.y+72),false)
 const moveBag=(dx,dy)=>{
  const {x,y}=pouchRect()
  const e={pointerId:6,pointerType:'touch',clientX:x+131,clientY:y+72,preventDefault(){}}
  cv.onpointerdown(e)
  e.clientX+=dx;e.clientY+=dy
  cv.onpointermove(e);cv.onpointerup(e)
  assert.equal(pouch.open,false)
 }
 moveBag(160,-100)
 assert.equal(pouchRect().x,closed.x+160)
 assert.equal(pouchRect().y,closed.y-100)
 moveBag(-160,100)
 assert.deepEqual(pouchRect(),closed)
 scene04.render();showPouch();drawRadio()
 finger(102,441)
 assert.equal(pouch.open,true)
 assert.deepEqual(pouchRect(),closed)
 finger(closed.x+131,closed.y+7);assert.equal(pouch.open,false)
 assert.deepEqual(pouchRect(),closed)
 finger(102,441);assert.equal(pouch.open,true)
 const {x:ox,y:oy,w,h}=pouchRect()
 assert.equal(w,262);assert.equal(h,145)
 const top=[58,53,42][model]
 showPouch();drawRadio()
 for(let n=0;n<8;n++){
  const cx=[54,56,55][model]+22*(n%4),cy=top+(n>=4?25:0)
  assert.deepEqual(flBags.hit(cx,cy),['spray',n])
  finger(ox+cx,oy+cy);assert.equal(data.tool,'spray');assert.equal(data.hue,n);assert.equal(chosen(),currentSpray(n).hex)
  showPouch();besideTool()
  finger(ox+cx,oy+cy);assert.equal(data.tool,'none')
 }
 assert.equal(data.nib,picked)
 for(const a of [136,144,153,164])assert.deepEqual(flBags.hit(a,top),['marker',0])
 for(let i=0;i<4;i++){
  data.nib=i;data.tool='none';showPouch()
  finger(ox+146,oy+top);assert.equal(mode,'pilot');assert.equal(data.tool,'marker')
  showPouch();besideTool()
  finger(ox+153,oy+top);assert.equal(data.tool,'none');assert.equal(data.nib,i)
  for(let j=0;j<12;j++){cycleTip(1);assert.equal(data.nib,i)}
 }
 data.tool='none';data.nib=picked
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
 assert.equal(mode,'pilot');assert.equal(data.tool,'marker');assert.equal(data.nib,picked)
 scene04.preparePaint('book');assert.equal(mode,'paint');assert.equal(practice,true)
 captureStroke();drawPoint(area.x+65,area.y+65,true);undoStroke()
 finish('done');assert.equal(mode,'pilot')
 if(model<2)shopFromMap()
}
console.log('Three synchronized bags, one marker per bag, no book shortcut, undo, five tapes and fixed-center LCD')
data.cash=savedCash
scene04.action('paint');walk()
assert.equal(mode,'paint');assert.ok(shutter)
captureStroke();drawPoint(area.x+40,area.y+40,true);drawPoint(area.x+95,area.y+65,false)
finish('done');assert.equal(mode,'pilot')
if(!clothing.fitting){
 const saved=JSON.parse(localStorage.getItem(isoKey))
 assert.ok(saved.marks.some(m=>m.shutter&&m.id===3))
 assert.equal(saved.bags.cash,savedCash);assert.equal(saved.marker,singleMarker.ids[picked])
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
assert.deepEqual(sprayCodes,[1501,1602,7745,3107,7765,2110,7722,7738])
assert.deepEqual(data.slots,[0,1,2,3,4,5,6,7])
assert.equal(spray24.items.length,24)
assert.equal(new Set(spray24.items.map(v=>v.hex)).size,24)
assert.deepEqual(spray24.restore([1,1,1,1,1,1]),spray24.initial)
for(let i=0;i<8;i++){
 assert.equal(render(i,i,true).width,136)
 assert.equal(render(i,i,false).height,540)
}
scene04.front();scene04.action('shop');walk()
assert.equal(shop85,true);scene04.render()
const savedAtSal=localStorage.getItem(isoKey)
for(let i=0;i<4;i++){
 finger(65+i*57,414,0,0,'pointercancel')
 const before=data.nib;finger(65+i*57,414,i===3?-57:57,0);assert.equal(data.nib,before)
 finger(65+i*57,414);assert.equal(data.nib,i);assert.equal(data.tool,'marker')
 if(!clothing.fitting)assert.equal(JSON.parse(localStorage.getItem(isoKey)).marker,singleMarker.ids[i])
}
const capBefore=data.cap
finger(889,410);counter85.key('c');finger(425,374);finger(887,426)
assert.equal(data.cap,capBefore);assert.ok(shop85);assert.equal(data.nib,3)
if(!clothing.fitting)assert.equal(JSON.parse(localStorage.getItem(isoKey)).cap,capBefore)
assert.deepEqual(sprayCodes,spray24.initial)
assert.equal(data.cash,savedCash)
console.log('4 markers, no nozzle selector, previous nozzle preserved, drag, persistence OK')
finger(319.5+5*43,210);finger(780,498)
assert.equal(sprayCodes[7],1924);assert.equal(shop85,true)
finger(319.5+4*43,368);finger(780,498);assert.equal(sprayCodes[7],7738)
finger(448,210)
finger(332,498,0,0,'pointercancel')
finger(332,498,80,0)
assert.deepEqual(sprayCodes,spray24.initial)
finger(332,498)
assert.equal(sprayCodes[0],3105)
assert.equal(data.hue,0)
assert.equal(chosen(),'#F5099F')
assert.equal(data.cash,savedCash)
finger(448,210);finger(396,498)
assert.equal(sprayCodes[1],3105)
if(!clothing.fitting)assert.deepEqual(spray24.restore(JSON.parse(localStorage.getItem(isoKey)).sprayCodes),sprayCodes)
else assert.equal(savedAtSal,localStorage.getItem(isoKey))
finger(922,34)
assert.equal(shop85,false)
assert.equal(salCanvas.style.display,'none')
scene04.render()
scene04.action('paint');walk()
assert.equal(mode,'paint')
assert.equal(brushColor,'#F5099F')
// Simulate the real pointer path with a deterministic clock in the VM.
const point14={clientX:560,clientY:240,pointerId:47,button:0,preventDefault(){}}
function press14(t){
 setTestTime(t);cv.onpointerdown(point14)
 assert.equal(pen,47);assert.equal(reserve85.active,true)
}
function release14(t,type='pointerup'){
 setTestTime(t);cv.onpointerup({...point14,type});assert.equal(pen,null);assert.equal(reserve85.active,false)
}
data.cap=1
press14(5000);setTestTime(20000);aerosolFrame();assert.equal(reserve85.levels[1],.75)
cv.onpointermove({...point14,clientX:600})
release14(35000)
assert.equal(reserve85.levels[1],.5);assert.equal(reserve85.levels[0],1)
undoStroke();assert.equal(reserve85.levels[1],.5)
setTestTime(205000);aerosolFrame();assert.equal(reserve85.levels[1],.5)
data.cap=4
press14(206000);release14(212000,'pointercancel')
assert.equal(reserve85.levels[1],.3)
if(!clothing.fitting){
 const saved=JSON.parse(localStorage.getItem(isoKey))
 assert.equal(saved.sprayLevels[1],.3);assert.equal(saved.cap,4)
 restoreSprays85(saved);assert.equal(reserve85.levels[1],.3)
 assert.equal(sprayCodes[0],sprayCodes[1])
}
press14(222000);setTestTime(231000);aerosolFrame()
assert.equal(data.cans,7);assert.equal(data.tool,'none');assert.equal(pen,null)
assert.equal(reserve85.levels[1],0);assert.equal(reserve85.levels[0],1)
assert.ok(!data.slots.includes(1));assert.ok(pouch.open)
showPouch();drawRadio();besideTool()
const slot14=n=>{
 const [x,y]=bagGrid.center(flBags.state.active,n),r=pouchRect()
 finger(r.x+x,r.y+y)
}
slot14(1);assert.equal(data.tool,'none')
slot14(0);assert.equal(data.tool,'spray')
reserve85.levels.fill(0);reserve85.levels[0]=.1;syncSlots85()
press14(240000);setTestTime(243001);cv.onpointermove(point14)
assert.equal(data.cans,0);assert.deepEqual(data.slots,[]);assert.equal(data.tool,'none')
if(!clothing.fitting){
 const saved=JSON.parse(localStorage.getItem(isoKey))
 restoreSprays85(saved);assert.equal(data.cans,0)
}
setTestTime(undefined)
finish('done');assert.equal(mode,'pilot')
scene04.action('paint');walk()
assert.equal(mode,'paint');assert.equal(data.tool,'marker')
cv.onpointerdown(point14);cv.onpointerup(point14)
assert.equal(data.cans,0);assert.equal(reserve85.active,false)
finish('done')
scene04.front();scene04.action('shop');walk()
assert.equal(shop85,true)
finger(319.5,222);finger(780,498);finger(922,34)
assert.deepEqual(data.slots,[7]);assert.equal(data.cans,1);assert.equal(data.hue,7)
assert.equal(reserve85.levels[7],1)
restoreSprays85({sprayCodes:[1501,1602,7745,7765,2110,7722],hue:4})
assert.equal(data.hue,5);assert.equal(data.cans,8);assert.ok(reserve85.levels.every(f=>f===1))
restoreSprays85({sprayCodes:spray24.initial.slice(),hue:2})
assert.equal(data.hue,2);assert.equal(data.cans,8);assert.ok(reserve85.levels.every(f=>f===1))
console.log('Pointer timing, idle, undo, cap change, cancellation, depletion, marker fallback, restock and old saves OK')
console.log('Big Sal 06, canceled gestures, duplicate selection, save and shutter color OK')
})()
