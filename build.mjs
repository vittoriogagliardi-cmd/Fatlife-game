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
import {bake} from './core/kit03.mjs'
function section(start,end,code=''){
 const a=html.indexOf(start),b=html.indexOf(end,a+1)
 if(a<0||b<=a)throw Error('Missing ISO section '+start)
 html=html.slice(0,a)+code+'\n'+html.slice(b)
}
const runtime=read('core/world.js').replace('FAT_LIGHTS',()=>JSON.stringify([0,1,2,3].map(bake)))
section('function pilotStreet(){','let pointer85=null')
section('const gridW=850','function sprite85',runtime)
section('grid85=new Uint8Array(gridW','tiles85=[];for(let slot')
section('function steer85(','function shutterBoard(')
insert('Math.atan2(2*v,u)*4','Math.atan2(v,u)*4')
insert('tiles85[index],height=34','tiles85[index],height=54')
insert('g.imageSmoothingEnabled=true;g.drawImage(art[p.row',`g.filter='brightness('+day44.brightness+')'
 g.imageSmoothingEnabled=true;g.drawImage(art[p.row`)
insert('walk85(1002,746,\'paint\')',"walk85(...grid44.project(5.5,.57),'shop')")
insert('Mott Haven 1985 • ISO 08','Mott Haven 1985 • Big Sal 44')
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
 try{return fn.call(fatModules[name],{ctx:g,grid:grid44,light:{...day44},mode,seconds:time,dt:clock85,hero:{...hero85},camera:{...view85,scale:scale85,overview:overview85},width:cv.width,height:cv.height})}
 finally{g.restore()}
}
`)
insert('requestAnimationFrame(frame)}',"fatDraw('ui','screen')\nrequestAnimationFrame(frame)}")
new Script(html.split('<script>')[1].split('</script>')[0])
mkdirSync('dist',{recursive:true})
writeFileSync('dist/index.html',html)
console.log('dist/index.html',names.join(' + '))
