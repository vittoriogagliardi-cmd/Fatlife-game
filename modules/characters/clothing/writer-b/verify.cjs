// Run from the repo root. Optional output folder for 84 transparent sprite sheets.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const assert=require('node:assert/strict')
const {createCanvas:canvas,loadImage}=require('@napi-rs/canvas')
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8')
const closet=vm.runInNewContext(read('../catalog.js')+';flCloset')
const {groups,looks,names}=closet,write=process.argv[2]
const out=(file,data)=>{if(write){const p=path.join(write,file);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,data)}}
const pairings=[]
for(let j=0;j<17;j++)for(let t=0;t<9;t++){
 closet.reset();closet.show(1);closet.choose(t);closet.show(2);closet.choose(j)
 const expect=j===8||j===10?0:t
 assert.equal(closet.trial[1],expect)
 assert.equal(closet.trial[2],j)
 if(expect===t)pairings.push([t,j])
}
assert.equal(pairings.length,137)
let total=0
for(const [t,j] of pairings)for(let h=0;h<13;h++)for(let p=0;p<12;p++)for(let s=0;s<10;s++)for(let b=0;b<3;b++){
 const a=[h,t,j,p,s,b]
 const cost=closet.price(a)
 assert(Number.isInteger(cost)&&cost>=0&&cost<=23)
 assert(a.every((i,k)=>groups[k].items[i]!==undefined))
 total++
}
assert.equal(total,641160)
console.log(total,'catalog tuples validated, including',pairings.length,'shirt and jacket combinations')
;(async()=>{
 const atlas=await loadImage(path.join(__dirname,'../../writer-e/02/poses.webp'))
 const motion=vm.runInThisContext('(canvas)=>{'+read('motion.js')+';return createMotion}')(canvas)(atlas)
 const {W,H}=motion,base=canvas(W*4,H*8),g=base.getContext('2d')
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(atlas,0,0,W*4,H*8)
 const manifest={cell:[W,H],draw:[168,232],origin:[84,211],directions:['E','SE','S','SO','O','NO','N','NE'],poses:[0,1,2,3],cycle:[1,2,3,0],idle:0,speedMax:8/3,groups,files:[]}
 const coverage=new Set(),distinct=new Map()
 const slab=canvas(4*W,8*H)
 let frames=0
 function verify(a,group,number,name){
  if(coverage.size%6===0&&global.gc)global.gc()
  const key=a.join('-')
  if(!group&&coverage.has(key))return
  coverage.add(key)
  const sheet=group&&write?slab:null
  if(sheet)sheet.getContext('2d').clearRect(0,0,4*W,8*H)
  const hash=require('node:crypto').createHash('sha256')
  for(let d=0;d<8;d++)for(let f=0;f<4;f++){
   const pic=motion.pose(a,d,f),v=pic.getContext('2d').getImageData(0,0,W,H).data
   if(key==='0-0-3-0-0-0')assert.deepEqual(v,g.getImageData(f*W,d*H,W,H).data)
   let n=0
   for(let i=3;i<v.length;i+=4)if(v[i]>8){
    const t=i>>2
    if(t<W||t>=W*(H-1)||t%W===0||t%W===W-1)throw Error('Clipped '+[key,d,f])
    n++
   }
   assert(n>4200&&n<17000,'invalid area '+[key,d,f,n])
   hash.update(v);frames++
   if(sheet)sheet.getContext('2d').drawImage(pic,W*f,H*d)
  }
  const stamp=hash.digest('hex')
  assert(!distinct.has(stamp)||distinct.get(stamp)===key,'Indistinguishable '+distinct.get(stamp)+' and '+key)
  distinct.set(stamp,key)
  if(group){
   const file=group+'/'+String(number).padStart(2,'0')+'-'+name.replaceAll(' ','-')+'.png'
   if(sheet)out(file,sheet.toBuffer('image/png'))
   manifest.files.push({file,items:a})
  }
 }
 for(const [i,a] of looks.entries())verify(a,'Completi',i,names[i])
 for(const [k,group] of groups.entries())for(const [n,name] of group.items.entries()){
  const a=looks[0].slice()
  if(k===1)a[2]=16
  a[k]=n
  verify(a,group.name,n,name)
 }
 assert.equal(manifest.files.length,84)
 out('manifest.json',JSON.stringify(manifest,null,2))
 console.log('Verified 84 sheets, 2688 cells. Original B matches.')
 for(const a of looks)for(let b=0;b<3;b++)verify([...a.slice(0,5),b])
 for(const [i,[t,j]] of pairings.entries())verify([i%13,t,j,i%12,i%10,i%3])
 // Expose all trouser/shoe seams, including boots over socks.
 for(let p=0;p<12;p++)for(let s=0;s<10;s++)verify([p,5,16,p,s,(p+s)%3])
 for(const [i,k] of [1,2,3,0].entries())assert.equal(motion.phase({walking:true,cycle:i+.25}),k)
 assert.equal(motion.phase({walking:false,cycle:2}),0)
 console.log('Unique outfits',coverage.size,'Total frames checked incl. repeats',frames)
})().catch(err=>{console.error(err.message.slice(0,350),err.stack.split('\n').slice(-4));process.exitCode=1})
