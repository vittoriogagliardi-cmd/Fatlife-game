const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {createCanvas}=require('@napi-rs/canvas')
const out=path.resolve(process.argv[2]||'out-military-m65')
async function main(){
 const art=await require('./review.cjs')(),{W,H,labels}=art
 const list=['id,beanie,jacket,jeans,bag'],seen=new Set(),seenHD=new Set()
 const digest=b=>require('crypto').createHash('sha256').update(b).digest('hex')
 const c=createCanvas(W,H),atlas=createCanvas(4*W,8*H),g=atlas.getContext('2d'),hd=createCanvas(650,801)
 for(const dir of ['Street','HD','UI'])fs.mkdirSync(path.join(out,dir),{recursive:true})
 for(let i=0;i<6;i++)fs.copyFileSync(__dirname+'/../bag'+i+'.webp',path.join(out,'UI',labels[3][i%3]+(i<3?'-closed':'-open')+'.webp'))
 for(let i=0;i<192;i++){
  const a=[i>>4&3,i>>2&3,i&3,i>>6],id=('00'+(i+1)).slice(-3),name=id+'-'+a.map((j,l)=>labels[l][j]).join('-')
  list.push(name.replaceAll('-',','))
  g.clearRect(0,0,atlas.width,atlas.height)
  const poses=new Set()
  for(let d=0;d<8;d++)for(let f=0;f<4;f++){
   art.pose(a,d,f,c)
   const b=c.getContext('2d').getImageData(0,0,W,H).data
   poses.add(digest(b));let count=0
   for(let n=0;n<W*H;n++)if(b[n*4+3]>64){
    count++
    assert.ok(n%W>0&&n%W<W-1&&n>=W&&n<W*(H-1),'crop '+name)
   }
   assert.ok(count>3600,'empty '+name)
   g.drawImage(c,f*W,d*H)
  }
  assert.equal(poses.size,32)
  const b=atlas.toBuffer('image/png')
  seen.add(digest(b));fs.writeFileSync(path.join(out,'Street',name+'.png'),b)
  const p=art.portrait(a,hd).toBuffer("image/png")
  seenHD.add(digest(p));fs.writeFileSync(path.join(out,'HD',name+'.png'),p)
  if(i%8===7){global.gc?.();console.log(id,seen.size,seenHD.size)}
 }
 assert.equal(seen.size,192);assert.equal(seenHD.size,192)
 fs.writeFileSync(path.join(out,'index.csv'),list.join('\n')+'\n')
 fs.writeFileSync(path.join(out,'README.txt'),'FAT LIFE · Military M-65 · 01/01/2027\nStreet · 4 × 8 celle RGBA da 147 × 203 px, resa a 168 × 232, ancora 84,211.\nDirezioni E SE S SO O NO N NE. Colonne 0,1,2,3. Fermo 0. Passo 1,2,3,0.\nHD · fotogramma camerino a tre quarti. UI · Sport, Workwear, Military, chiuso e aperto.\nSequenza del CSV per borsa, berretto, giacca e jeans. La pagina genera le pose a richiesta dagli stessi master.\n')
}
main().catch(e=>{console.error(e);process.exit(1)})
