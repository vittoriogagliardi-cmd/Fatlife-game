// Pixel registration: waist centre, crown, sole. All layer masks use the same local coordinates.
function makeTailor(images){
 const frames=[
 [4,222,31,769],[0,223,40,764],[0,610,44,765],[0,995,43,764],[0,1397,32,763],[0,1768,34,762],
 [4,603,32,768],[1,218,32,772],[1,610,35,772],[1,996,40,772],[1,1387,32,772],[1,1764,32,772],
 [2,211,30,772],[2,604,34,772],[2,993,32,772],[2,1378,40,772],[2,1761,32,772],
 [3,275,18,952],[3,797,18,952],[3,1324,18,952],
 [4,997,32,768],[4,1386,32,768],[4,1769,32,768],
 [5,302,40,953],[5,798,40,953],[5,1294,40,953]]
 const memo=new Map()
 function base(i){
  if(memo.has(i))return memo.get(i)
  const [sheet,x,y,b]=frames[i],z=(b-y)/740,im=images[sheet]
  const c=canvas(400,790),g=c.getContext('2d')
  g.drawImage(im,x-209*z,y-30*z,389*z,790*z,11,0,389,790)
  memo.set(i,c);return c
 }
 // A mask specifies attachment seams, independently of resolution.
 function piece(g,n,points,dx=0,dy=0){
  g.save();g.translate(dx,dy);g.beginPath()
  for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1])
  g.closePath();g.clip();g.drawImage(typeof n==='number'?base(n):n,0,0);g.restore()
 }
 const head=[0,7,8,9,10,16,16,16,16,1,3,4,5],shirt=[21,20,20,20,21,10,22,21,6]
 const outer=[17,18,19,0,1,2,3,4,5,16,7,8,9,11,16,16,21]
 const trouser=[0,1,2,3,4,5,7,16,9,10,11,9],feet=[0,1,3,4,7,8,9,10,16,8]
 const dye=(g,mask,rgb,accept,light)=>{
  const [x,y,w,h]=mask,im=g.getImageData(x,y,w,h),p=im.data
  for(let k=0;k<p.length;k+=4){
   let r=p[k],m=p[k+1],b=p[k+2],z=x+(k/4%w),t=y+Math.floor(k/4/w)
   if(!p[k+3]||!accept(r,m,b,z,t))continue
   const l=(r+m+b)/(3*light)
   for(let j=0;j<3;j++)p[k+j]=rgb[j]*l
  }g.putImageData(im,x,y)
 }
 let cache=new Map()
 function model(a){
  const key=a.join('/')
  if(cache.has(key))return cache.get(key)
  const [hat,top,jacket,pants,shoes,bag]=a
  const exact=flCloset.index(a)
  let n=outer[jacket]
  if(jacket===16)n=shirt[top]
  if(jacket===9&&top===0)n=6
  if(jacket===12&&top===1)n=14
  if(jacket===11&&top===8)n=12
  const c=canvas(400,790),g=c.getContext('2d',{willReadFrequently:true})
  const m=exact>=0?exact:n
  // Use the complete style frame when all the pieces belong together.
  if(exact>=0&&!bag)g.drawImage(base(m),0,0)
  else {
   const leg=trouser[pants],shoe=feet[shoes]
   const hem=({1:387,2:493,3:391,4:419,5:360,6:425,7:412,8:396,9:403,10:390,11:430,12:407,14:415,16:431,17:397,18:407,19:474,20:410,21:410,22:429})[m]||411
   // Start legs below the waistband. Cover the two socket gaps behind the bag.
   const sw=['#7584a4','#393239','#777c98','#38354e','#862d37','#273f98','#ac2527','#35344b','#ac8764','#627598','#7c8bac','#aa713f'][pants]

   g.fillStyle=sw;g.fillRect(154,hem-6,146,Math.max(1,492-hem));g.fillRect(136,461,72,160)
   const join=Math.max(hem,leg===2?497:leg===4?524:leg===11?438:leg===7?420:leg===16?435:411)
   piece(g,leg,[165,join,301,join,301,477,311,490,317,677,313,701,283,702,230,711,126,711,107,681,120,623,203,619,215,504,161,469])
   if(join>hem){
    const donor=leg===2||leg===4||leg===11||leg===16?8:leg
    g.drawImage(base(donor),166,439,133,64,162,hem,139,join-hem+4)
    if(donor===8&&leg!==16){
     const shade=leg===4?[129,40,47]:[118,130,162]
     dye(g,[162,hem,139,join-hem+4],shade,(r,m,b)=>b>r,51)
    }
   }
   if(pants===11)dye(g,[111,hem,215,695-hem],[162,104,57],(r,b,v)=>r>v,142)
   const boot=shoes===1||shoes===3||shoes===7
   const sole=boot?681:710
   piece(g,shoe,[90,sole,159,sole,201,sole-8,226,sole,283,sole-14,352,sole-11,362,790,90,790])
   if(shoes===9)dye(g,[100,690,270,90],[48,75,157],(r,h,b)=>r>h*1.6,78)
   // Original sleeves include the hands. Stop at the waistband between the wrists.
   piece(g,m,[36,134,188,134,197,143,224,153,252,159,274,152,290,137,390,145,390,482,306,482,301,hem,159,hem,162,479,60,479])
   if(m===2||m===19)piece(g,m,[110,335,355,335,340,472,320,hem,284,hem,280,396,239,396,238,hem,171,hem,165,475,105,458])
   if(m===4)piece(g,m,[212,357,274,357,261,477,233,520,210,465])
   const refTop=m<20?flCloset.looks[m][1]:[1,0,6][m-20]
   if(refTop!==top&&jacket!==16&&![8,10].includes(jacket)){
    const left=[236,235,236,235,241,239,232,238,235,231,236,228,228,222,230,230,234][jacket]
    const right=left+41
    if(![1,2,3].includes(refTop)||![1,2,3].includes(top))piece(g,shirt[top],[left,201,right,201,right+3,Math.min(hem-16,380),left+3,Math.min(hem-16,380)])
    if([1,2,3].includes(top)&&![16,17,18,19,14,8].includes(m))piece(g,20,[128,178,150,129,196,129,224,153,269,165,287,145,315,180,302,213,268,236,239,207,167,194])
   }
   if((top===2||top===3||top===4)&&top!==refTop){
    const dark=top===4,color=dark?[51,47,51]:top===2?[210,136,35]:[83,147,205]
    dye(g,[75,139,289,273],color,(r,m,b,x,y)=>Math.abs(r-b)<42&&r>92&&(jacket===16||jacket===11||x>226&&x<281||y<214&&x>135&&x<302),180)
   }
   if(top===7){
    const wide=jacket===16
    dye(g,wide?[116,167,210,239]:[235,207,36,163],[39,34,41],(r,m,b,x,y)=>Math.abs(r-b)<48&&r>92&&((x+y)%11>3&&(x-y+990)%11>3),175)
   }
   if(jacket===14||jacket===15)dye(g,[72,176,292,253],jacket===14?[28,110,66]:[48,95,162],(r,m,b,x,y)=>r>m*1.53&&r>b*1.4&&!(x>227&&x<277)&&y>188&&!(y<202&&x>211&&x<286)&&!(y>407&&(x<167||x>298)),81)
   piece(g,head[hat],[75,0,354,0,354,130,291,132,285,164,258,169,237,163,209,149,186,147,171,135,77,135])
   if(hat===6||hat===7||hat===8)dye(g,[132,18,209,116],hat===6?[137,49,44]:hat===8?[35,33,39]:[109,103,54],(r,m,b)=>b>r+6,53)

   // Place the grip over the wrist. The carry straps are in front of the leg.
   g.save();g.translate(-10,-102);g.scale(1.075,1.24)
   const rim=bag===0?[179,489,200,495,212,509,220,541,208,576,188,585,109,586]:
     bag===1?[175,478,196,482,211,553,210,574,173,587,109,586]:
      [173,478,201,483,216,531,215,567,179,588,114,588]
   piece(g,23+bag,[5,470,104,445,109,423,142,418,157,441,...rim,14,598])
   g.restore()
  }
  if(cache.size>=14)cache.delete(cache.keys().next().value)
  cache.set(key,c);return c
 }
 return {base,model}
}
