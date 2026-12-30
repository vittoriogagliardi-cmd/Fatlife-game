const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'../../..')
const read=f=>fs.readFileSync(path.join(root,f),'utf8')
const uri=f=>'data:image/'+path.extname(f).slice(1)+';base64,'+fs.readFileSync(path.join(root,f)).toString('base64')
const src='modules/ui/lcd01/'
let html=read('play08.html')
function swap(s,v){
 if(!html.includes(s))throw Error(s)
 html=html.replace(s,()=>v)
}
function cut(a,b,value){
 const i=html.indexOf(a),j=html.indexOf(b,i+1)
 if(i<0||j<0)throw Error(a)
 html=html.slice(0,i)+value+html.slice(j)
}
swap('PLAY 08.3 · Mott Haven · 2× · 18:30','PLAY 08.3 · LCD 01 · Mott Haven')
html=html.replaceAll('fatlife.test.play08','fatlife.test.lcd01').replaceAll('fatlife.play08.','fatlife.lcd01.')
swap(' function showMap(){',read(src+'minimap.js').replace('__CASE__',uri(src+'case.png'))+'\n function showMap(){')
swap('function render(){\n   if(viewport.hidden','function render(){\n   syncLCD()\n   if(viewport.hidden')
swap("if(s==='pilot'&&mode!=='pilot')","if(s!=='pilot')document.getElementById('fl-map').hidden=true;if(s==='pilot'&&mode!=='pilot')")
cut(' function overlay04(){',' let lastHUD=',` function overlay04(){
 }
`)
// Preserve all 10 destinations, 8 tours and 33 review points. Full screen is available inside the map.
swap("txt('SOUTH BRONX  /  1985',263,48,15,accent,'left')","tag(274,20,192,45,full()?'RIDUCI':'SCHERMO INTERO',toggleFull,ivory,15,'#352b40')")
swap("tag(49,466,210,48,'BIG SAL’S',front,", "tag(49,466,210,48,trial08?(trial08.back?'RIPETI':'RIENTRA'):'BIG SAL’S',trial08?()=>{mapToggle();reverse08()}:front,")
swap("tag(700,466,210,48,'SERRANDA',","tag(700,466,210,48,nearSal()&&h.y< -5.05?'DIPINGI':'SERRANDA',")
swap("tag(x,y,124,32,titles[i],go,closest()===a?accent:ivory,14,'#171423ed')","tag(x,y,124,32,titles[i],go,closest()===a?deep:ivory,14,closest()===a?'#cdd59a':'#20231deb')")
swap("box(84,111,792,264,'#292337')","box(84,111,792,264,'#d4d7a4')")
swap("a.w*6,108,'#baa692'","a.w*6,108,'#b3b886'")
swap("a.x<0&&a.y<0?'#49685f':'#5f4b52'","'#939969'")
swap("w*6,d*6,'#c3845f'","w*6,d*6,'#333724'")
swap("if(path.length){\n   hud.beginPath();hud.moveTo(X(h.x)","box(X(0),Y(-13),72,13,'#333724')\n if(path.length){\n   hud.beginPath();hud.moveTo(X(h.x)")
swap("hud.fillStyle='#ff5832'","hud.fillStyle='#ef2612'")
swap("hud.lineWidth=2;hud.strokeStyle=gold","hud.lineWidth=3;hud.strokeStyle='#cb501e'")
swap("hud.arc(X(h.x),Y(h.y),7","hud.arc(X(h.x),Y(h.y),8")
// Keep the lower-right hit area clear, including the Walkman and its cassette tray.
swap("return {x:clamp(pouch.x-w/2,left,960-right-w),y:clamp(pouch.y,2,cv.height-h-2),w,h}",`const y=clamp(pouch.y,2,cv.height-h-2)
 const guard=mode==='pilot'&&(radio.open||y+h>376)?158:0
 return {x:clamp(pouch.x-w/2,left,960-right-w-guard),y,w,h}`)
swap('tw/2,4,956-tw','tw/2,4,(mode==="pilot"?798:956)-tw')
const out=path.join(root,'dist')
html=require('../typography.cjs').applySystemFont(html)
fs.writeFileSync(path.join(out,'ui.html'),require('./review.cjs')(html))
fs.writeFileSync(path.join(out,'lcd01.html'),html)
if(process.argv[2]){
 const walls=JSON.parse(read('play08/walls.js').trim().match(/\[.*\]/)[0])
 const imgs=Object.fromEntries(walls.map(l=>[l.tag,uri('play0'+(l.phase||6)+'/'+l.tag+'.webp')]))
 const props=Object.fromEntries(['arredi','volumi','resti','suolo','erbe'].map(k=>[k,uri('modules/props/v3/'+k+(k==='erbe'?'.png':'.webp'))]))
 swap('modules/ui/uncle-daf/motion02.png',uri('modules/ui/uncle-daf/motion02.png'))
 swap('modules/characters/static100/residents.webp',uri('modules/characters/static100/residents.webp'))
 cut(' const url=(o.layer.phase','\n if(transferOK', ' const url=offlineArt[o.layer.tag]')
 cut('im.src=o.el===o.high?',':o.layer.low.src','im.src=o.el===o.high?offlineArt[o.layer.tag]')
 html=html.replace(/<script src="([^"]+)"><\/script>/g,(_,p)=>{
  let js=read(p)
  if(p.endsWith('props.js'))js='const packedProps='+JSON.stringify(props)+';\n'+js.replace("'modules/props/v3/'+key+'.webp'",'packedProps[key]').replace("'modules/props/v3/erbe.png'",'packedProps.erbe')
  if(p==='play08/walls.js')js='const offlineArt='+JSON.stringify(imgs)+';\n'+js
  return '<script>'+js+'\n</script>'
 })
 if(html.includes('<script src=')||html.includes('modules/props/v3/'))throw Error('offline assets')
 fs.writeFileSync(process.argv[2],html)
}
