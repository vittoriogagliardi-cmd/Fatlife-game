// Proposta A01. Eseguire con node modules/props/studies/a01.mjs
import assert from 'node:assert/strict'
export const hydrant = {
  id:'A01-02', role:'arredo urbano solido', states:['static'],
  x:5.55, y:1.65, z:0, radius:0.20, // celle, impronta circolare
  width:16, height:27, pivot:[8,77/3] // px logici dal vertice superiore sinistro
}
const a=hydrant
const collides=(x,y,r)=>Math.hypot(x-a.x,y-a.y)<a.radius+r
const depth=(x,y)=>x+y
const project=(x,y,z)=>[32*(x-y),16*(x+y)-4*z]
const r=0.25 // raggio del writer simulato
assert.equal(a.height*3*2,162)
assert.equal(a.height/54,0.5)
assert.ok(a.y+a.radius<2)
assert.ok(!collides(4.5,1.65,r))
assert.ok(collides(a.x,a.y,r))
for(let i=0;i<=100;i++){
  assert.ok(!collides(4.5,1.7*i/100,r))
  assert.ok(!collides(4+3*i/100,0.8,r))
}
for(const sign of [-1,1]){
  const x=a.x+sign*0.45,y=a.y+sign*0.45
  assert.ok(!collides(x,y,r))
  assert.equal(Math.sign(depth(x,y)-depth(a.x,a.y)),sign)
  assert.ok(Math.abs(project(x,y,0)[0]-project(a.x,a.y,0)[0])<1e-6)
}
console.log('A01 OK')
