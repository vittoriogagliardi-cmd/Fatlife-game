// Separate 06G trial. Start with the existing catalogue and replace only its fitting-room module.
const fs=require('node:fs'),path=require('node:path')
const read=(p,encoding='utf8')=>fs.readFileSync(path.resolve(__dirname,p),encoding)
require('../camerino-06g/build.cjs')
const target=path.resolve(__dirname,'../../../../dist/play-camerino-06g.html')
let html=read(target)
const start=html.indexOf('function mountClothing(inventory){'),end=html.indexOf('const previewMemory=')
if(start<0||end<=start||!html.includes("q.clip(shapes[a[3]],'evenodd')"))throw Error('Check 06G boundaries')
let code=read('../rivet-01/art.js')+'\n'+read('art.js')+'\n'+read('fitting.js')
for(const [token,file] of Object.entries({STREET:'../rivet-01/street.png',HD:'../rivet-01/hd.png',TABS:'../rivet-01/tabs.png',FIELD:'street.png',COAT:'hd.png',THREE:'tabs.png',ROOM:'../writer-00/room.webp',BOOK:'../camerino-06g/book.png',PARTS:'../camerino-06g/parts.png'})){
 const key='__'+token+'__'
 if(code.split(key).length!==2)throw Error(key)
 code=code.replace(key,()=> 'data:image/'+file.split('.').pop()+';base64,'+read(file,'base64'))
}
html=(html.slice(0,start)+code+'\n'+html.slice(end))
 .replace("q.clip(shapes[a[3]],'evenodd')","if(!art.rivet&&!art.unmasked)q.clip(shapes[a[3]],'evenodd')")
 .replace('Camerino 06G · Writer 00','Camerino 06G · Military M-65 + Rivet 01 + Writer 00')
 .replace('06G · CARICAMENTO','06G · M-65 · CARICAMENTO')
if(/preview1|localStorage.*play08|sessionStorage|__[A-Z]+__/.test(html))throw Error('Storage or template error')
for(const [,body] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(body)
fs.writeFileSync(target,html)
console.log('06G · Military M-65, Rivet 01 and Writer 00 · '+Buffer.byteLength(html)+' bytes')
