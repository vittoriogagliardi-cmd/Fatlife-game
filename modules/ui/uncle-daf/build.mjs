// Run from any directory after the main build. Write only the separate test entry.
import { readFileSync, writeFileSync } from 'node:fs'
const root=new URL('../../../',import.meta.url)
const read=(path,enc='utf8')=>readFileSync(new URL(path,import.meta.url),enc)
let html=read('../../../play08.html')
function replace(re,value){
  if(!re.test(html))throw new Error('Play 08.1 entry changed: '+re)
  html=html.replace(re,()=>value)
}
replace(/<title>.*?<\/title>/,"<title>Uncle DAF’s Graffiti Simulator · Play 08.1</title>")
replace(/<div id="boot">.*?<\/div>/,read('splash.html').replace('%%ATLAS%%',read('motion02.png','base64')))
replace(/\.then\(start85\)\.catch\([^\n]+/,'.then(()=>dafIntro.loaded(start85)).catch(dafIntro.fail)')
writeFileSync(new URL('play08-uncle-daf.html',root),html)
