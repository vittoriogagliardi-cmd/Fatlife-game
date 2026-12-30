// From repository root, run node build.mjs, then modules/ui/lcd01/build.cjs and this script with Node.
// Separate entry point. The shared play page and LCD 01 remain intact.
const fs=require('fs')
let s=fs.readFileSync('dist/lcd01.html','utf8')
function swap(a,b){if(!s.includes(a))throw Error(a);s=s.replace(a,()=>b)}
function cut(a,b,v=''){let i=s.indexOf(a),j=s.indexOf(b,i+1);if(i<0||j<0)throw Error(a);s=s.slice(0,i)+v+s.slice(j)}
s=s.replaceAll('fatlife.lcd01','fatlife.lcd02').replaceAll('fatlife.test.lcd01','fatlife.test.lcd02').replace('LCD 01','LCD 02')
cut('function counter85(){','function tint85',`
function dot02(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
function cross02(x,y,c){
 g.save();g.strokeStyle=c;g.lineWidth=2.4;g.beginPath()
 g.moveTo(x-8,y-8);g.lineTo(x+8,y+8);g.moveTo(x+8,y-8);g.lineTo(x-8,y+8);g.stroke();g.restore()
}
function counter85(){
 const y=467
 box(143,y-34,674,68,'#12111af5')
 colors85.forEach((c,i)=>{
  const x=178+i*50
  if(c===palette[data.hue])dot02(x,y,21,'#fff8df')
  dot02(x,y,18,'#12111a');dot02(x,y,16,c)
  touch(x-24,y-31,48,62,()=>{
   let j=palette.indexOf(c)
   if(j<0){j=data.hue;tint85(j,c);cache.clear();pouch.pack=null}
   data.hue=j;data.tool='spray';shop85=false;remember85()
  })
 })
 cross02(782,y,'#fff8df')
 touch(0,0,960,540,()=>{shop85=false})
}
`)
cut('function mapContent(){','function suspendControls()',`
// A single LCD sheet. Building geometry and walkable destinations come from the live scene.
function mapContent(){
 const step=6.25, X=x=>480+(x-10)*step, Y=y=>291+(y+18)*step
 const ink='#22291a',screenColor='#d6dca5'
 hud.clearRect(0,0,960,540)
 box(0,0,960,540,'#110f1b85')
 box(46,84,868,372,'#141610')
 box(49,87,862,366,screenColor)
 hud.save();hud.textAlign='left';hud.textBaseline='middle'
 hud.font='bold 27px Helvetica,"Helvetica Neue",Arial,sans-serif'
 hud.fillStyle=ink;hud.fillText('Mott Haven',72,121)
 cross02(878,119,ink)
 controls.push([846,87,66,65,mapToggle])
 box(71,148,818,2,ink)
 for(const a of lots){
  box(X(a.x-2),Y(a.y-16),a.w*step,18*step,'#aab47b')
  box(X(a.x),Y(a.y-14),(a.w-4)*step,14*step,'#9da970')
 }
 for(const a of sites)for(const [j,[x,y,w,d]] of blocks[a.i][5].entries()){
  const [dx,dy]=shifts[a.i+'-'+j]||[0,0]
  box(X(a.x+x+dx),Y(a.y+y-14+dy),w*step,d*step,'#535f3b')
 }
 box(X(0),Y(-13),12*step,2.1*step,'#535f3b')
 if(path.length){
  hud.beginPath();hud.moveTo(X(h.x),Y(h.y))
  for(const [a,b] of path)hud.lineTo(X(a),Y(b))
  hud.lineWidth=2.5;hud.strokeStyle='#e14324';hud.stroke()
 }
 hud.font='bold 14px Helvetica,"Helvetica Neue",Arial,sans-serif'
 hud.textAlign='center'
 for(const a of sites){
  const i=a.i,x=X(a.x+9),y=Y(a.y-7),w=Math.min(129,hud.measureText(titles[i]).width+14)
  const ly=y+(Math.abs(x-X(h.x))<w/2+11&&Math.abs(y-Y(h.y))<22?31:0)
  box(x-w/2,ly-13,w,26,screenColor)
  hud.fillStyle=ink;hud.fillText(titles[i],x,ly+1,w-9)
  controls.push([x-65,y-57,130,114,()=>{active=true;visit(i)}])
 }
 for(let y=89;y<452;y+=3)box(50,y,860,1,'#24330f0a')
 dot02(X(h.x),Y(h.y),9,'#fffce3');dot02(X(h.x),Y(h.y),7,'#ef2612')
 hud.restore()
 controls.push([0,0,960,540,()=>{if(overview85)mapToggle()}])
}
`)
cut(' function showMap(){',' function overlay04(){',' function showMap(){mapContent()}\n')
cut('function trialMenu(){',' // The V3 prop')
cut(' function showViews(){',' function mapToggle(){')
swap('if(viewport.hidden!==overview85)viewport.hidden=overview85','if(viewport.hidden)viewport.hidden=false')
swap('overview85=!overview85;active=true;radio.eject=false;', 'overview85=!overview85;active=true;radio.open=radio.eject=pouch.open=pouch.caps=false;')
swap("if(job==='shop'){h.dir=5;shop85=true}", "if(job==='shop'){h.dir=5;shop85=true;radio.open=radio.eject=pouch.open=pouch.caps=false}")
swap('}else{pouch.open=false;return}', '}else{pouch.open=radio.open=radio.eject=false;return}')
swap('function besideTool(){','function besideTool(){\n if(!pouch.open&&mode==="pilot")return')
cut(' panel(tab.x+4',' if(radio.until>time)',`
 const line=tapeList[radio.index].genre+' · NTS'
 box(x+6,y+h,w-12,25,'#12111aec');txt(line,x+w/2,y+h+12,14,paper)
`)
swap("ctl(.20,.724,.139,.088,'◀◀'", "ctl(.06,.746,.20,.14,'◀◀'")
swap("ctl(.36,.724,.139,.088,'▶'", "ctl(.285,.746,.20,.14,'▶'")
swap("ctl(.52,.724,.139,.088,'×',radioToggle)","ctl(.735,.746,.20,.14,'×',radioToggle)")
swap("ctl(.68,.724,.139,.088,'▶▶'","ctl(.51,.746,.20,.14,'▶▶'")
swap('hit(a-2,b-6,c+4,d+12,fn)','hit(a-2,b-9,c+4,d+18,fn)')
swap('if(!shutter||!pilot)return','if((!shutter&&!practice)||!pilot)return')
swap("if(practice){go('pilot');return}", "if(practice){finish('done');return}")
swap("if(pilot&&practice){pen=null;go('pilot');scene04.restoreBag();return}", "if(pilot&&practice){book02=layer;pen=null;historyInk=[];go('pilot');scene04.restoreBag();return}")
swap("pouch.y=type==='book'?63:414","pouch.y=414")
swap('function paintUI(){aerosolFrame();',`
let book02=null
function drawBar02(){
 box(0,-44,960,44,'#14131b')
 if(historyInk.length){
  txt('Annulla',57,-22,16,'#fff6dc')
  touch(0,-44,114,44,undoStroke)
 }
 if(practice){
  txt('Pulisci',165,-22,16,'#fff6dc')
  touch(115,-44,100,44,()=>{captureStroke();resetMist();ctx.clearRect(0,0,area.w,area.h);dirty03=true})
 }
 txt('Fine',914,-22,16,'#fff6dc')
 touch(863,-44,97,44,()=>finish('done'))
}
function paintUI(){aerosolFrame();`)
swap("bg.fillStyle='#774027';bg.fillRect(0,0,960,540);bg.fillStyle='#ffedc5';bg.fillRect(area.x,area.y,W,H)","bg.fillStyle='#27242d';bg.fillRect(0,0,960,540);bg.fillStyle='#fff4d8';bg.fillRect(area.x,area.y,W,H);historyInk=[];if(book02)ctx.drawImage(book02,0,0,W,H)")
swap('if(!shutter){for(let r of', 'if(!shutter&&!pilot){for(let r of')
swap('if(shutter)return shutterControls();','if(pilot&&(shutter||practice))return drawBar02();if(shutter)return shutterControls();')
swap("const topInset=mode==='paint'&&shutter?44:0","const topInset=mode==='paint'&&(shutter||pilot&&practice)?44:0")
swap("if(k==='Enter'&&hd){action(nearSal()&&h.y< -5?'paint':'shop');return true}", "if(k==='Enter'&&hd){if(nearSal())action(h.y< -5?'paint':'shop');return true}")
swap("if(pilot&&mode==='pilot'){\n if(scene04.key(k))", "if(pilot&&mode==='paint'&&k==='Escape'){finish('done');return}\nif(pilot&&mode==='pilot'){\n if(scene04.key(k))")
swap('if(!shop85&&k===\'Enter\'){overview85=false;scene04.action(\'shop\')}',"if(!shop85&&k==='Enter'){overview85=false}")
swap('const size=136,margin=10','const size=116,margin=12')
swap('const w=pouch.open?262:220,h=pouch.open?145:144','const w=pouch.open?262:184,h=pouch.open?145:120')
swap('const y=clamp(pouch.y,2,cv.height-h-2)','const y=clamp(pouch.y+(pouch.open?0:20),2,cv.height-h-2)')
swap('pouch.y=clamp(t.y+dy,2,cv.height-2-t.h)','pouch.y=clamp(t.y+dy,2,cv.height-2-t.h)-(pouch.open?0:20)')
swap('pouch.x=119;pouch.y=390;', 'pouch.x=103;pouch.y=390;')
swap('pouch.x=122;pouch.y=414','pouch.x=106;pouch.y=437')
swap('const y=clamp(pouch.y+(pouch.open?0:20),2,cv.height-h-2)','const y=clamp(pouch.y+(pouch.open?0:20),mode==="paint"?46:2,cv.height-h-2)')
swap("const y=clamp(r.y+(r.h-h)*.5,2,cv.height-h-33)", "const y=clamp(r.y+(r.h-h)*.5,mode==='paint'?46:2,cv.height-h-33)")
swap("txt(caption,a+c/2,b+d/2,12,'#201b2b')",`g.save();g.translate(Math.round(a+c/2),Math.round(b+d/2));g.fillStyle='#211c28'
 if(caption==='×'){g.rotate(Math.PI/4);g.fillRect(-7,-1,14,2);g.fillRect(-1,-7,2,14)}
 else{
  if(caption==='◀◀')g.scale(-1,1)
  for(const off of (caption==='▶'?[0]:[-4,4])){
   g.beginPath();g.moveTo(off-3.5,-5);g.lineTo(off+4,0);g.lineTo(off-3.5,5);g.fill()
  }
 }
 g.restore()`)
swap('const y=clamp(r.y+(r.h-h)/2,4,cv.height-h-4)',"const y=clamp(r.y+(r.h-h)/2,mode==='paint'?46:4,cv.height-h-4)")
swap("if(shutter){W=900;H=522;", "if(practice&&pilot)area.y=12;\nif(shutter){W=900;H=522;")
swap('p.drawImage(atlas,(h.x-29-x0)*unit,(h.y-29-y0)*unit,58*unit,58*unit,-29,-29,58,58)',`p.drawImage(atlas,(h.x-29-x0)*unit,(h.y-29-y0)*unit,58*unit,58*unit,-29,-29,58,58)
  if(path.length){
   p.beginPath();p.moveTo(0,0)
   for(const [a,b] of path)p.lineTo(a-h.x,b-h.y)
   p.strokeStyle='#df421d';p.lineWidth=.68;p.lineJoin='round';p.stroke()
  }`)
swap('let lastX,lastY','let lastX,lastY,lastEnd')
swap('if(!button.hidden&&h.x===lastX&&h.y===lastY)return','if(!button.hidden&&h.x===lastX&&h.y===lastY&&lastEnd===path[path.length-1])return;lastEnd=path[path.length-1]')
swap("if(k==='Escape'&&hd&&path.length){stop();return true}","if(k==='Escape'&&hd&&path.length&&!radio.open&&!pouch.open){stop();return true}")
swap("else if(radio.open)radio.open=false;else shop85=false;","else if(radio.open)radio.open=false;else if(pouch.open)pouch.open=pouch.caps=false;else shop85=false;")
swap("if(!shop85&&k==='Enter'){overview85=false}else if(k==='b')pouch.open=!pouch.open;", "if(!shop85&&k==='Enter'){overview85=false}else if(!shop85&&!overview85&&k==='b'){pouch.open=!pouch.open;if(!pouch.open)pouch.caps=radio.open=radio.eject=false}")
fs.writeFileSync('dist/lcd02.html',s)
