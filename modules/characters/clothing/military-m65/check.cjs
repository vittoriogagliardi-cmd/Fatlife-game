const fs=require('node:fs'),path=require('node:path')
const parent=path.resolve(__dirname,'..')
const setup=fs.readFileSync(path.join(parent,'check.cjs'),'utf8')
 .replace("dir+'index.html'","dir+'play-camerino-06g.html'")
 .replace("run(fs.readFileSync(__dirname+'/steps.js','utf8'))","run(extra)")
 .replace('dumpPNG(){}',"dumpPNG(c,n){if(process.env.REVIEW)fs.writeFileSync('../military/'+n+'.png',c.toBuffer('image/png'))}")
 .replace("append(){}","append(x){if(x.id)nodes[x.id]=x;if(x.width===1920)nodes.view=x;if(x.width===320)nodes.lcd=x}")
const extra=`
assert.equal(shop85,'clothing')
assert.equal(scene04.state.zoom,2)
assert.equal(scene04.h.x,4.5);assert.equal(scene04.h.y,1.5)
assert.equal(scene04.h.dir,1)
function finger(x,y,dx=0,dy=0,type='pointerup'){
 const e={pointerId:6,pointerType:'touch',clientX:x,clientY:y,preventDefault(){}}
 cv.onpointerdown(e)
 cv.onpointerup({...e,type,clientX:x+dx,clientY:y+dy})
}
function swatch(j,i){finger(525+i*42,[229,305,381][j])}
const slots00=JSON.stringify(data.slots)
const snapshot06G=n=>{clothing.paint();dumpPNG(document.getElementById('view'),'look06g'+n)}
assert.equal(clothing.look,2)
snapshot06G('Original')
for(const preset of ['Desert','Navy','Black','Original']){
 finger(644,167);snapshot06G(preset)
}
swatch(0,1);swatch(1,3);swatch(2,2)
snapshot06G('Custom')
finger(695,117);assert.equal(clothing.look,1)
finger(823,117);assert.deepEqual(clothing.selection,[1,3,2,0])
finger(644,167);assert.deepEqual(clothing.selection,[0,0,0,0])
finger(695,117);assert.equal(clothing.look,1)
snapshot06G('Rivet')
finger(644,167);assert.deepEqual(clothing.selection,[1,1,1,0])
finger(825,290,60,8);assert.equal(clothing.selection[3],2)
snapshot06G('RivetOlive')
finger(553,117);assert.equal(clothing.look,0)
assert.deepEqual(clothing.selection,[0,0,0,2])
swatch(1,2)
finger(690,117);assert.equal(clothing.look,1)
assert.deepEqual(clothing.selection,[1,1,1,2])
finger(644,167);snapshot06G('RivetRed')
finger(644,167);snapshot06G('RivetBlack')
finger(644,167);assert.deepEqual(clothing.selection,[0,0,0,2])
finger(553,117);assert.deepEqual(clothing.selection,[0,2,0,2])
swatch(1,0);finger(690,117)
finger(881,289);assert.deepEqual(clothing.selection,[0,0,0,0])
finger(644,167,0,0,'pointercancel')
finger(315,300,65,5)
assert.equal(shop85,'clothing')
assert.deepEqual(clothing.selection,[0,0,0,0])
finger(825,290,60,8);assert.equal(clothing.selection[3],2)
finger(881,289);assert.equal(clothing.selection[3],0)
for(let look of [2,1,0]){
finger(look===2?825:look?690:553,117)
assert.equal(clothing.look,look)
for(let n=0;n<192;n++){
 const a=[n>>4&3,n>>2&3,n&3,n>>6]
 if(a[3]!==clothing.selection[3])finger(878,289)
 for(let row=0;row<3;row++)swatch(row,a[row])
 assert.deepEqual(clothing.selection,a)
 assert.equal(flBags.state.active,a[3])
}
finger(878,289)
for(let i=0;i<3;i++)swatch(i,0)
if(look){
 for(let model=0;model<3;model++){
  if(model)finger(878,289)
  finger(534,168);assert.deepEqual(clothing.selection,[3,3,3,model])
  finger(643,168);assert.deepEqual(clothing.selection,[0,0,0,model])
  clothing.paint();finger(315,300)
  assert.equal(shop85,false)
  assert.equal(flBags.state.active,model)
  scene04.front();scene04.render()
  dumpPNG(document.getElementById('streetHD'),'street'+look+model)
  for(let d=0;d<8;d++)for(let f=0;f<4;f++){
   const c=canvas(168,232),g=c.getContext('2d')
   g.translate(84,211);clothing.draw(g,{dir:d,walking:f!==0,cycle:f-1})
   assert.ok(g.getImageData(0,0,168,232).data.some(v=>v>100))
  }
  assert.ok(scene04.buttons(880,35));assert.equal(clothing.look,look)
 }
 finger(881,289)
}
}
for(let bag00=0;bag00<3;bag00++){
 if(bag00)finger(878,289)
 finger(534,168)
 assert.deepEqual(clothing.selection,[0,1,3,bag00])
 snapshot06G(bag00)
 finger(598,168,60,4)
 assert.deepEqual(clothing.selection,[2,2,3,bag00])
 snapshot06G('mix'+bag00)
 swatch(1,3);snapshot06G('custom'+bag00)
 assert.deepEqual(clothing.selection,[2,3,3,bag00])
 finger(643,168);assert.deepEqual(clothing.selection,[0,0,0,bag00])
 for(let i=1;i<=5;i++){
  finger(643,168)
  assert.deepEqual(clothing.selection,[...[[0,0,0],[1,1,1],[2,2,2],[3,3,3],[2,2,3],[0,1,3]][i],bag00])
 }
 clothing.paint();finger(315,300)
 assert.equal(shop85,false)
 assert.equal(flBags.state.active,bag00)
 assert.equal(JSON.stringify(data.slots),slots00)
 const persisted=JSON.parse(localStorage.getItem('fatlife.camerino.06g.looks.v3'))
 assert.deepEqual([...persisted.colors[persisted.look],persisted.bag],clothing.selection)
 assert.equal(localStorage.getItem('fatlife.writer00.06g.v1'),null)
 scene04.render()
 dumpPNG(document.getElementById('view'),'room'+bag00)
 const lcd=document.getElementById('lcd')
 assert.equal(document.getElementById('fl-map').hidden,false)
 const center=()=>Array.from(lcd.getContext('2d').getImageData(160,160,1,1).data)
 assert.deepEqual(center(),[239,38,18,255])
 const map00=()=>Array.from(lcd.getContext('2d').getImageData(85,85,150,150).data).join(',')
 const first00=map00()
 scene04.jump(2);scene04.render()
 assert.notEqual(map00(),first00);assert.deepEqual(center(),[239,38,18,255]);scene04.front()
 for(const on of [false,true]){
  pouch.open=on
  const {x,y,w,h}=pouchRect()
  assert.equal(w,on?262:220);assert.equal(h,on?145:144)
  g.fillStyle='#938e80';g.fillRect(0,0,960,540)
  showPouch();drawRadio()
  const b=canvas(w,h);b.getContext('2d').drawImage(cv,-x,-y);dumpPNG(b,'ui'+bag00+on)
 }
 const y=[58,53,42][bag00]
 for(let i=0;i<6;i++)assert.deepEqual(flBags.hit(54+22*(i%3),i<3?y:y+25),[52+31*(i%3),i<3?45:77])
 for(let i=0;i<3;i++)assert.deepEqual(flBags.hit(117+7*i,y),[137+13*i,55])
 assert.deepEqual(flBags.hit(146,y),[48,111])
 assert.deepEqual(flBags.hit(106,y+48),[105,112])
 const rect=pouchRect()
 assert.ok(radio.clicks.some(c=>rect.x+190>=c.x&&rect.x+190<c.x+c.w&&rect.y+y>=c.y&&rect.y+y<c.y+c.h))
 pouch.open=false
 scene04.render()
 assert.ok(scene04.buttons(880,35));assert.equal(shop85,'clothing')
 for(let j=0;j<3;j++)swatch(j,0)
 assert.deepEqual(clothing.selection,[0,0,0,bag00])
}
finger(825,117);assert.equal(clothing.look,2)
finger(25,70)
assert.equal(shop85,false)
assert.equal(localStorage.getItem('fatlife.writer00.preview1'),null)
console.log('576 outfits, presets, three bags, UI, hit targets, centered moving LCD OK')
`+fs.readFileSync(parent+'/writer-b/pages-check.cjs','utf8').split('for(let direction=0;')[1].split('\n`')[0].replace(/^/,'for(let direction=0;')
new Function('require','__dirname','extra',setup)(require,parent,extra)


