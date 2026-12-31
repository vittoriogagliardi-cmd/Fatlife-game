assert.equal(mode,"pilot");assert.ok(scene04.valid(19.45,-21))
for(let i=0;i<10;i++){
 scene04.jump(i);scene04.action('clothing')
 assert.equal(scene04.state.task,'clothing','route '+i)
}
for(let i=0;i<1000&&shop85!=='clothing';i++)scene04.move(.08)
assert.equal(shop85,'clothing')
function renderCheck(){taps=[];clothing.paint()}
function tapCheck(x,y){
 let b=taps.find(t=>x>=t.x&&x<t.x+t.w&&y>=t.y&&y<t.y+t.h)
 assert.ok(b,'missing '+x+','+y);b.fn();renderCheck()
}
renderCheck();tapCheck(578,350);tapCheck(716,242)
tapCheck(208,494);tapCheck(861,356);tapCheck(861,356);tapCheck(861,356);tapCheck(861,356);tapCheck(861,356);tapCheck(861,356);tapCheck(583,242)
tapCheck(380,491)
console.log('after',flCloset.trial,flCloset.price(flCloset.trial))
if(!clothing.fitting)assert.ok(flCloset.price(flCloset.trial)>data.cash)
tapCheck(380,491);tapCheck(558,407)
tapCheck(288,214)
tapCheck(585,350);tapCheck(711,243)
console.log('Jacket test',flCloset.trial)
assert.equal(flCloset.trial[2],1)
tapCheck(260,341);tapCheck(709,218)
assert.equal(flCloset.trial[5],1);tapCheck(720,407)
assert.equal(shop85,false)
assert.equal(data.cash,clothing.fitting?10:0)
assert.equal(flBags.state.active,1)
if(!clothing.fitting){
 let sv=JSON.parse(localStorage.getItem(isoKey))
 flBags.restore(sv.bags);clothing.restore(sv.clothing)
 assert.deepEqual(flCloset.state.wear,[0,0,1,0,0,1])
 assert.equal(flCloset.price(flCloset.state.wear),0)
}else assert.equal(localStorage.getItem(isoKey),null)
console.log('Purchase, restore, outfit OK')
scene04.render()
console.log('Rendered street')
for(const n of [0,1,2]){
 flBags.state.active=n;pouch.open=false;showPouch();pouch.open=true;showPouch()
 const [y,low]=[[59,84],[66,90],[54,77]][n]
 for(let i=0;i<6;i++)assert.deepEqual(flBags.hit(54+22*(i%3),i<3?y-12:low-12),[52+31*(i%3),i<3?45:77])
 assert.deepEqual(flBags.hit(144,y),[48,111])
}
pouch.open=false
for(let i=0;i<10;i++){
 scene04.jump(i);scene04.render()
 scene04.action('clothing')
 for(let j=0;j<800&&!shop85;j++)scene04.move(.08)
 assert.equal(shop85,'clothing')
 assert.ok(Math.abs(scene04.h.x-19.45)<.01)
 assert.ok(Math.abs(scene04.h.y+21)<.01)
 scene04.render();clothing.close()
}
console.log('10 routes, 10 renders and all bags OK')
scene04.key('m');scene04.render();scene04.buttons(265,120);assert.equal(scene04.state.task,'clothing')
console.log('Map shortcut OK')
for(const [i,group] of flCloset.groups.entries()){
  flCloset.show(i)
  for(let n=0;n<group.items.length;n++){
   flCloset.reset();flCloset.choose(n)
   assert.equal(flCloset.trial[i],n)
   assert.ok(flCloset.price(flCloset.trial)>=0)
  }
}
flCloset.show(6)
for(let i=0;i<20;i++){flCloset.choose(i);assert.equal(flCloset.index(flCloset.trial),i)}
const mock={cash:0}
assert.equal(flCloset.checkout(mock,flBags.state),false)
assert.equal(mock.cash,0)
flCloset.restore(undefined,{owned:[0,1],active:1})
assert.equal(flCloset.state.wear[5],1)
assert.equal(flCloset.state.wear[2],3)
assert.equal(tapeList.length,5)
assert.equal(scene04.state.zoom,2)
console.log("64 options, 20 presets, migration and low balance OK")
