import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {Script} from 'node:vm'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=p=>readFileSync(p,'utf8')
let html=read('iso.html')
function insert(anchor,code){
 if(html.split(anchor).length!==2)throw Error('ISO 08 anchor missing or ambiguous: '+anchor)
 html=html.replace(anchor,()=>code)
}
const names=['environment','props','characters','ui']
const units=names.map(n=>{
 const src=read('modules/'+n+'/index.js')
 if(/<\/script/i.test(src))throw Error(n+' contains an HTML closing script')
 new Script('('+src+'\n)',{filename:n})
 return n+':('+src+'\n)'
})
insert('<script>',`<script>
const fatModules={${units.join(',\n')}}
function fatDraw(name,phase){
 const fn=fatModules[name][phase]
 if(!fn)return
 g.save()
 try{return fn.call(fatModules[name],{ctx:g,mode,seconds:time,dt:clock85,hero:{...hero85},camera:{...view85,scale:scale85,overview:overview85},width:cv.width,height:cv.height})}
 finally{g.restore()}
}
`)
const ground='g.save();g.transform(1,.007,0,1,0,0);g.drawImage(art[0],0,0)'
insert(ground,"if(fatDraw('environment','world')!==true){"+ground)
insert('g.restore()\n  if(route85.length){',"g.restore()}\n fatDraw('props','world')\n if(route85.length){")
const hero='sprite85(h,h.moving||route85.length>0)'
insert(hero,"if(fatDraw('characters','world')!==true)"+hero+"\n fatDraw('props','foreground')")
insert('requestAnimationFrame(frame)}',"fatDraw('ui','screen')\nrequestAnimationFrame(frame)}")
new Script(html.split('<script>')[1].split('</script>')[0])
mkdirSync('dist',{recursive:true})
writeFileSync('dist/index.html',html)
console.log('dist/index.html',names.join(' + '))
