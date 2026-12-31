// Run from the repository root. Publish only the new HTML alongside play08.html.
const fs=require('node:fs'),path=require('node:path')
const {integrate,shopSource}=require('./build.cjs')
const root=path.resolve(__dirname,'../../../..')
const read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n')
function once(src,key,value){
 if(src.split(key).length!==2)throw Error('Check upstream before publishing: '+key)
 return src.replace(key,()=>value)
}
let html=integrate(read(path.join(root,'play08.html')))
const replace=(a,b)=>{html=once(html,a,b)}
function section(left,right,str){
 const i=html.indexOf(left),j=html.indexOf(right,i+left.length)
 if(i<0||j<0)throw Error('Missing range '+left)
 replace(html.slice(i,j),str)
}
replace('FAT LIFE · PLAY 08.6 · Mott Haven · 2×','FAT LIFE · Writer B · Prova guardaroba · 2×')
section('<style>\n#boot{display:flex','<aside hidden>',`<div id="boot" role="status">FAT LIFE<small>WRITER B · CARICAMENTO CAMERINO</small></div>
<script>
const dafIntro={
 loaded(start){start()},
 fail(error){
  console.error(error)
  const boot=document.getElementById('boot')
  if(!boot)return
  boot.innerHTML='FAT LIFE<small>CARICAMENTO INTERROTTO · TOCCA PER RIPROVARE</small>'
  boot.onclick=()=>location.reload()
 }
}
</script>
`)
replace('Premi START e ruota il telefono','Ruota il dispositivo')
let shop=once(shopSource(),"new URLSearchParams(location.search).get('clothing')==='test'","true")
shop=once(shop,"root+'writer-b/poses.webp'","'modules/characters/writer-e/02/poses.webp'")
for(const [file,code] of [['motion',read(path.join(__dirname,'motion.js'))],['shop',shop]]){
 if(/<\/script/i.test(code))throw Error(file)
 replace('<script src="modules/characters/clothing/writer-b/'+file+'.js?v=B1"></script>','<script>\n'+code+'\n</script>')
}
// Isolate all game and Walkman storage, even if the URL has no parameters.
replace('const policeEnabled=false','const previewMemory={getItem(){return null},setItem(){}}\nconst policeEnabled=false')
html=html.replace(/\b(localStorage|sessionStorage)\./g,'previewMemory.')
section(' started=time\n const params=new URLSearchParams(location.search),tour=', '\n}\nfunction writer(g)',` started=time
 clothing.open()`)
replace('   if(shop85===\'clothing\')clothing.paint();else if(shop85)counter85()',`   if(shop85==='clothing')clothing.paint()
   else if(shop85)counter85()
   else if(!radio.open&&!pouch.open&&!wide){
    tag(821,14,125,46,'Camerino',()=>{stop();clothing.open()},'#ffba51',17,'#11181cf5')
   }`)
if(/localStorage|sessionStorage|electric-yard|writer-b\/poses|writer-b\/shop/.test(html))throw Error('Page isolation')
for(const [,body] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(body)
const dir=path.join(root,'dist')
fs.mkdirSync(dir,{recursive:true})
fs.writeFileSync(path.join(dir,'play-writer-b.html'),html)
console.log('Writer B · dist/play-writer-b.html · Big Sal’s 2×')
