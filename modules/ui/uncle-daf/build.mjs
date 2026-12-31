// Optional test entry. Inline only the intro, preserving the game's relative paths.
import { readFileSync, writeFileSync } from 'node:fs'
const root=new URL('../../../',import.meta.url)
const read=(path,enc='utf8')=>readFileSync(new URL(path,import.meta.url),enc)
const page=read('../../../play08.html')
const template=read('splash.html').trim()
if(!page.includes(template)||!page.includes('dafIntro.loaded(start85)')){
  throw Error('Verificare la splash di Play 08 prima di creare la prova')
}
const url=name=>{
  const mime=name.endsWith('.wav')?'audio/wav':name.endsWith('.png')?'image/png':'image/webp'
  return 'data:'+mime+';base64,'+read('skyline/'+name,'base64')
}
const intro=template
  .replace(/const files=\[([^\]]+)\]/,(_,names)=>
    'const files='+JSON.stringify(JSON.parse('['+names.replaceAll("'",'"')+']').map(url)))
  .replace('folder+files[i]','files[i]')
  .replace("folder+'electric-yard.wav'",()=>JSON.stringify(url('electric-yard.wav')))
  .replace('new Error(files[i])',"new Error('Skyline '+i)")
const html=page.replace(template,()=>intro)
  .replace(/<title>.*?PLAY ([\d.]+).*?<\/title>/,"<title>Uncle DAF’s Graffiti Simulator · Play $1</title>")
writeFileSync(new URL('play08-uncle-daf.html',root),html)
