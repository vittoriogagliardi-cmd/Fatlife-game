// Run from the repository root. Only the staged build is changed.
import {readFileSync,writeFileSync} from 'node:fs'
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8')
export function integrate(html){
 if(html.includes('const clothing=mountClothing(flBags)'))return html
 function edit(a,b){
  if(html.split(a).length!==2)throw Error('Play 08 · integrazione borse, controllare '+a)
  html=html.replace(a,()=>b)
 }
 edit('let pouch,grab',read('bags.js').replace('__SKINS__',read('skins.json'))+'\nlet pouch,grab')
 edit('Promise.all([scene04.prepareWriter()', 'Promise.all([flBags.ready,scene04.prepareWriter()')
 edit('marks:data.marks,brands:data.brands,palette','bags:{...flBags.state,cash:data.cash},marks:data.marks,brands:data.brands,palette')
 edit('data.brands=saved.brands','flBags.restore(saved.bags);data.brands=saved.brands')
 edit("if(job==='shop'){","if(job==='bags'){shop85='bags';radio.open=radio.eject=pouch.open=pouch.caps=false}\n       if(job==='shop'){")
 edit('if(shop85)counter85()', "if(shop85==='bags')flBags.shop();else if(shop85)counter85()")
 edit('if(nearSal()&&h.y< -4.95',`// Sector 06: site 5, lot 1. Front at y=-22, x=16..22.
 if(u>=38*96&&u<44*96&&v>u*.5-22*96-220&&v<=u*.5-22*96&&h.y>=-22){
  route(19.45,-21.0,'bags');return
 }
 if(nearSal()&&h.y< -4.95`)
 edit("if(k==='Escape'){if(overview85)","if(k==='Escape'){if(shop85==='bags'){shop85=false;return}if(overview85)")
 const start=html.indexOf('if(!pouch.open){g.drawImage(art[14]'),end=html.indexOf('if(pouch.caps)',start)
 if(start<0||end<start)throw Error('showPouch')
 edit(html.slice(start,end),'flBags.paint(x,y,w,h)\n if(!pouch.open){g.restore();return}\n ')
 edit('const a=t.a-t.x,b=t.b-t.y','const [a,b]=pouch.caps?[t.a-t.x,t.b-t.y]:flBags.hit(t.a-t.x,t.b-t.y)')
 edit('r.x+171,r.y+28,61,83,radioToggle','r.x+172,r.y+29,54,67,radioToggle')
 return html
}
if(process.argv[1]===new URL(import.meta.url).pathname){
 if(!process.argv[2])await import('../../../build.mjs')
 const path=process.argv[2]||'dist/index.html'
 writeFileSync(path,integrate(readFileSync(path,'utf8')))
}
