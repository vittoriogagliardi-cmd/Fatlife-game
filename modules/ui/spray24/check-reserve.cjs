const assert=require('node:assert/strict'),fs=require('node:fs')
const api=new Function(fs.readFileSync(__dirname+'/reserve.js','utf8')+';return sprayReserve')()
let now=0
const c=api.create(()=>now)
assert.deepEqual(api.seconds,[90,60,50,40,30])
for(let i=0;i<5;i++)for(let j=0;j<8;j++){
 c.restore()
 const start=now,ms=api.seconds[i]*1000
 assert.ok(c.begin(j,i));assert.equal(c.begin((j+1)%8,i),false)
 for(let k=0;k<200;k++){now=start+ms*k/200;assert.equal(c.sample(),-1)}
 now=start+ms
 assert.equal(c.stop(),j);assert.equal(c.levels[j],0)
 assert.equal(c.begin(j,i),false)
 assert.equal(c.levels.reduce((a,b)=>a+b),7)
}
c.restore([0,1.1,-1,.3,null,NaN,.7,1])
assert.deepEqual(c.levels,[0,1,1,.3,1,1,.7,1])
assert.equal(api.ink(.25),'#fff3d2');assert.equal(api.ink(.1),'#ffb32b');assert.equal(api.ink(.09),'#ff4a38')
console.log('Five nozzle durations × eight slots, damaged saves and indicator thresholds OK')
