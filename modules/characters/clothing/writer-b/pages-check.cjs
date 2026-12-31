// Run the real page with the same canvas host and catalog tests as Clothing.
const fs=require('node:fs'),path=require('node:path')
const parent=path.resolve(__dirname,'..')
const setup=fs.readFileSync(path.join(parent,'check.cjs'),'utf8')
 .replace("dir+'index.html'","dir+'play-writer-b.html'")
 .replace("run(fs.readFileSync(__dirname+'/steps.js','utf8'))","run(extra);run(fs.readFileSync(__dirname+'/steps.js','utf8'))")
const extra=`
assert.equal(shop85,'clothing')
assert.equal(clothing.fitting,true)
assert.equal(scene04.state.zoom,2)
assert.equal(scene04.h.x,4.5);assert.equal(scene04.h.y,1.5)
assert.equal(scene04.h.dir,1)
function pressB(x,y){
 taps=[];clothing.paint()
 const hit=taps.find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)
 assert.ok(hit);hit.fn()
}
pressB(208,494);pressB(716,242)
pressB(380,491)
for(let d=0;d<8;d++){time+=1.325;taps=[];clothing.paint()}
pressB(720,407)
assert.equal(shop85,false)
assert.equal(flCloset.index(flCloset.state.wear),1)
scene04.render()
assert.ok(scene04.buttons(880,35));assert.equal(shop85,'clothing')
assert.equal(flCloset.index(flCloset.trial),1)
pressB(208,494);pressB(580,242);pressB(720,407)
assert.equal(flCloset.index(flCloset.state.wear),0)
assert.equal(shop85,false)
assert.equal(scene04.h.x,4.5);assert.equal(scene04.h.y,1.5)
for(let direction=0;direction<8;direction++){
 scene04.front()
 const actor=scene04.h,[x,y]=scene04.screen(actor.x,actor.y),angle=direction*Math.PI/4
 const cycle=actor.cycle
 pointer85={x:x/2+500*Math.cos(angle),y:y/2+250*Math.sin(angle),driving:true}
 scene04.move(.025)
 assert.equal(actor.dir,direction)
 assert.equal(actor.walking,true)
 assert.ok(Math.abs(Math.hypot(actor.x-4.5,actor.y-1.5)-.025*8/3)<1e-6)
 assert.ok(Math.abs(actor.cycle-cycle-.025*8/3*3.4)<1e-6)
 pointer85=null;scene04.move(.025)
 assert.equal(actor.walking,false)
 assert.equal(actor.dir,direction)
}
scene04.front();remember85();rememberTape();save()
assert.equal(localStorage.getItem('fatlife.test.play08'),null)
assert.equal(localStorage.getItem('fatlife.play08.base'),null)
console.log("Touch speed 8/3, direction, phase, stop, storage OK")
console.log("Direct entry, 2x, change, walk, street, return and reset OK")
`
new Function('require','__dirname','extra',setup)(require,parent,extra)
