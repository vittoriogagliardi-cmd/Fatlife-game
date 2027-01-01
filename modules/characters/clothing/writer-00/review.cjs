const fs=require('fs'),vm=require('vm'),{createCanvas,loadImage}=require('@napi-rs/canvas')
async function load(){
 const n=fs.readFileSync(__dirname+'/wardrobe.js','utf8')
 const factory=vm.runInThisContext(n+(n.includes('return {pose,')?'':'\nreturn {pose,template};}')+';writer00Art')
 const [sheet,room,...bags]=await Promise.all(['../../writer-e/02/poses.webp','room.webp','../bag0.webp','../bag1.webp','../bag2.webp'].map(p=>loadImage(__dirname+'/'+p)))
 return factory(sheet,room,bags,createCanvas)
}
module.exports=load
if(require.main===module)load().then(art=>{
 for(const id of process.argv.slice(2)){
  const a=id.split('').map(Number),c=createCanvas(8*135,4*202),g=c.getContext('2d')
  g.fillStyle='#9c8b7b';g.fillRect(0,0,c.width,c.height)
  for(let d=0;d<8;d++)for(let f=0;f<4;f++){
   g.drawImage(art.pose(a,d,f),d*135-5,f*202)
  }
  fs.writeFileSync('../../../../../r'+id+'.png',c.toBuffer('image/png'))
 }
})
