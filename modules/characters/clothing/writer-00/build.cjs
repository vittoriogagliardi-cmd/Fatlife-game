// Run from the repository root. Only the derived test page is published.
const fs=require('node:fs'),path=require('node:path')
const read=(p,encoding='utf8')=>fs.readFileSync(path.resolve(__dirname,p),encoding)
require('../writer-b/pages.cjs')
let html=read('../../../../dist/play-writer-b.html')
function edit(a,b){
 if(html.split(a).length!==2)throw Error('Recheck upstream '+a.slice(0,55))
 html=html.replace(a,()=>b)
}
function cut(a,b,value){
 const i=html.indexOf(a),j=html.indexOf(b,i+1)
 if(i<0||j<0)throw Error(a)
 edit(html.slice(i,j),value)
}
edit('Writer B · Prova','Writer 00 · Prova')
edit('WRITER B · CARICAMENTO','WRITER 00 · CARICAMENTO')
const src=read('wardrobe.js')+'\n'+read('inventory.js')+'\n'+read('fitting.js').replace('__ROOM__','data:image/webp;base64,'+read('room.webp','base64'))
cut('<script src="modules/characters/clothing/catalog.js','const previewMemory=','<script>\n'+src+'\n')
cut('function remember85(){','const colors85=', 'function remember85(){}\n')
cut(' try{\n let saved=JSON.parse(previewMemory.getItem(isoKey))',' pouch.x=103;', '')
edit('pouch.x=103;pouch.y=390','pouch.x=119;pouch.y=390')
edit('pouch.open?262:184,h=pouch.open?145:120','pouch.open?262:220,h=pouch.open?145:144')
edit('pouch.y+(pouch.open?0:20)','pouch.y')
edit('cv.height-2-t.h)-(pouch.open?0:20)','cv.height-2-t.h)')
cut(" const names=['Sport','Workwear','Military'], prices=",' function paint(x,y,w,h){',` const state={active:0}
 const rows=[[70,95],[65,90],[54,79]]
 const opened=[]
`)
edit('g.drawImage(art[i+3],x,y,w,h)','g.drawImage(opened[i]??=openBag00(art[i+3],i),x,y,w,h)')
edit('return {state,restore,paint,hit,ready:', 'return {state,paint,hit,ready:')
edit('y+a-19,7.5,50','y+a-27,7.5,52')
edit('y+a-19,51,60','y+a-24,51,53')
edit('b>=top-22&&b<bottom+1)return [137','b>=top-26&&b<bottom+2)return [137')
edit('172,r.y+29,54,67','172,r.y+[40,36,26][flBags.state.active],54,60')
if(/flCloset|localStorage.*play08|sessionStorage|electric-yard/.test(html))throw Error('Storage isolation')
for(const [,body] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(body)
fs.writeFileSync(path.resolve(__dirname,'../../../../dist/play-writer-00.html'),html)
console.log('Writer 00 · dist/play-writer-00.html')
