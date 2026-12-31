// Optional: node modules/characters/clothing/export.cjs [folder] with @napi-rs/canvas.
// Each PNG has 5 columns (rest and four gait phases) x 8 directions.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const {createCanvas:canvas,loadImage}=require('@napi-rs/canvas')
const out=path.resolve(process.argv[2]||'clothing-export')
const src=n=>fs.readFileSync(path.resolve(__dirname,n),'utf8')
const world={canvas}
const {looks,names,groups}=vm.runInNewContext(src('catalog.js')+';flCloset',world)
const writer=vm.runInNewContext(src('../../../play08/art1.js')+';fl08Art1[8]')
const jobs=looks.map((items,i)=>['Looks',i,names[i],items])
groups.forEach(({items},j)=>items.forEach((s,i)=>{
 const a=looks[18].slice();if(j===1)a[2]=16
 a[j]=i
 if(j===2&&[10,8].includes(i))a[1]=0
 jobs.push(['Head','Shirts','Jackets','Pants','Shoes','Bags'].slice(j,j+1).concat(i,s,[a]))
}))
;(async()=>{
 const head=await loadImage(Buffer.from(writer.split(',')[1],'base64'))
 const motion=vm.runInNewContext(src('motion.js')+';createMotion',world)(head)
 const W=motion.W,H=motion.H,manifest={cell:[W,H],anchor:[48,97],rows:['E','SE','S','SW','W','NW','N','NE'],columns:['Idle','Contact A','Pass A','Contact B','Pass B'],groups,files:[]}
 let count=0
 for(const [group,num,label,items] of jobs){
  if(process.argv[3]&&group!==process.argv[3])continue
  fs.mkdirSync(path.join(out,group),{recursive:true})
  const frame=canvas(5*W,8*H),g=frame.getContext('2d')
  for(let d=0;d<8;d++)for(let f=0;f<5;f++){
   const pic=motion.pose(items,d,f),p=pic.getContext('2d').getImageData(0,0,W,H).data
   let size=0
   for(let q=3;q<p.length;q+=4)if(p[q]>0){
    const t=q>>2
    if(t<W||t>=W*(H-1)||t%W===0||t%W===W-1)throw Error('Clipped '+[group,num,d,f])
    size++
   }
   if(size<1250)throw Error('Incomplete '+[group,num,d,f])
   g.drawImage(pic,f*W,d*H);count++
  }
  const file=group+'/'+String(num).padStart(2,'0')+'-'+label.replaceAll(' ','-')+'.png'
  fs.writeFileSync(path.join(out,file),frame.toBuffer('image/png'))
  manifest.files.push({file,items})
  if(num===0)console.log(group)
 }
 if(!process.argv[3])fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify(manifest,null,2))
 console.log(manifest.files.length+' sheets, '+count+' verified cells')
})().catch(err=>{console.error(err);process.exitCode=1})
