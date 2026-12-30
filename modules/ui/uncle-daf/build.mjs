// Run from any directory after the main build. Write only the separate test entry.
import { readFileSync, writeFileSync } from 'node:fs'
const root=new URL('../../../',import.meta.url)
const read=(path,enc='utf8')=>readFileSync(new URL(path,import.meta.url),enc)
let html=read('../../../play08.html')
function replace(re,value){
  if(!re.test(html))throw new Error('Play 08 entry changed: '+re)
  html=html.replace(re,()=>value)
}
const sheet=read('motion02.png','base64')
if(html.includes('dafIntro.loaded(start85)')){
  // The shared entry already has the intro. Only inline the test's PNG.
  const version=html.match(/<title>.*?PLAY (\d+\.\d+)/)?.[1]
  if(!version)throw Error('Missing Play version')
  replace(/<title>.*?<\/title>/,"<title>Uncle DAF’s Graffiti Simulator · Play "+version+"</title>")
  replace(/sheet\.src='modules\/ui\/uncle-daf\/motion02\.png'/, "sheet.src='data:image/png;base64,"+sheet+"'")
}else{
  // Original Play 08.1 source without a start screen.
  replace(/<title>.*?<\/title>/,"<title>Uncle DAF’s Graffiti Simulator · Play 08.1</title>")
  replace(/<div id="boot">.*?<\/div>/,read('splash.html').replace('%%ATLAS%%',sheet))
  replace(/\.then\(start85\)\.catch\([^\n]+/,'.then(()=>dafIntro.loaded(start85)).catch(dafIntro.fail)')
}
writeFileSync(new URL('play08-uncle-daf.html',root),html)
