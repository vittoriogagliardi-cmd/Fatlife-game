// 8 headings x (idle + 4 contacts). Cross-sections in body coordinates
// (right, vertical, forward), shaded and depth-tested on the game's pixel grid.
function createMotion(original){
 const W=96,H=108,TAU=Math.PI*2
 const swatches='d0875c 25181a f1e5d7 443942 eac083 c59f51 e1322a 354269 222536 212129 693039 657044 5088b2 89a0bc bdbac7 d99b32 344d39 366390 2b43ad 339eac 9f7546 6f813e 626144 7d4924 b48357 5c6281 313346 913540 ca4126 853335 484d38 383643 22232c 78778d 865129 ef8133 b37b46 777e8d 444a55 606277 ca3580 995239 a05536 365d83 564237 791e29 56657d ebd2a6 97663b 446e50 3a7655 3c5489 1a1c24 5c3a30 283945 b78f62 457ad0 904538 764932 384c27 b9ab9d'.split(' ').map(s=>[0,2,4].map(i=>parseInt(s.slice(i,i+2),16)))
 const hats=[6,7,21,6,6,7,10,11,9,1,1,1,19],tops=[2,14,15,12,9,2,16,2,6]
 const coats=[17,45,11,35,17,30,47,9,18,6,6,17,31,20,50,51,2]
 const denim=[25,31,46,26,27,18,6,8,55,13,13,24],shoe=[2,36,2,9,2,6,9,6,2,17]
 const cache=new Map()
 const ln=Math.hypot
 function render(a,d,f){
  const [cap,tee,j,p,s,bag]=a
  const C=canvas(W,H),g=C.getContext('2d'),im=g.createImageData(W,H),pixels=im.data
  const Z=new Float32Array(W*H).fill(-999),parts=new Uint8Array(W*H)
  const angle=TAU*d/8,cs=Math.cos(angle),sn=Math.sin(angle)
  const stride=[0,1,0,-1,0][f],lift=[0,0,1,0,-1][f],bob=f===0?0:lift?-1:1
  const coat=coats[j],shirt=tops[tee],pant=denim[p],foot=shoe[s]
  const hood=tee>=1&&tee<=3,vest=j===11||j===4,plain=j===16
  const y0=51+bob,plaid=j===9||j===14||j===15,shorts=p===9
  let id=0
  function screen(x,y,z){return [48+z*cs-x*sn,3+y+.19*(x*cs+z*sn),x*cs+z*sn]}
  function point(x,y,z,col,lit,part){
   x=Math.round(x);y=Math.round(y);if(x<1||y<1||x>=W-1||y>=H-1)return
   const k=y*W+x
   if(z<Z[k])return
   const rgb=swatches[col],v=Math.max(.31,Math.min(1.24,Math.round((lit+.041*Math.sin(x*92.81+y*43.3))*8)/8))
   Z[k]=z;parts[k]=part
   for(let h=0;h<3;h++)pixels[k*4+h]=Math.round(rgb[h]*v)+(h===2?9:4)*(1-v)
   pixels[k*4+3]=255
  }
  // Rasterise the actual turn of each sleeve, hem, leg and cap instead of mirroring a pose.
  function tri(A,B,L,paint,part){
   const ax=A[0],ay=A[1],bx=B[0]-ax,by=B[1]-ay,cx=L[0]-ax,cy=L[1]-ay,det=bx*cy-cx*by
   if(Math.abs(det)<.00001)return
   const endX=Math.floor(Math.max(ax,B[0],L[0])),endY=Math.floor(Math.max(ay,B[1],L[1]))
   const startX=Math.ceil(Math.min(ax,B[0],L[0])),startY=Math.ceil(Math.min(ay,B[1],L[1]))
   for(let y=startY;y<=endY;y++)for(let x=startX;x<=endX;x++){
    let u=((x-ax)*cy-(y-ay)*cx)/det,v=(bx*(y-ay)-by*(x-ax))/det,w=1-u-v
    if(u<-.00001||v<-.00001||w<-.00001)continue
    let z=w*A[2]+u*B[2]+v*L[2]
    if(Z[y*W+x]>z)continue
    const l=w*A[3]+u*B[3]+v*L[3]
    let col=typeof paint==='number'?paint:paint(w*A[4]+u*B[4]+v*L[4],w*A[5]+u*B[5]+v*L[5],w*A[6]+u*B[6]+v*L[6])
    point(x,y,z,col,l*(1+.042*Math.sin(y*1.12+x*.65)),part)
   }
  }
  function volume(sections,paint,steps=16){
   let prev,part=++id
   for(const [x,y,z,rx,rz=rx,fl=1] of sections){
    let ring=[]
    for(let i=0;i<steps;i++){
     let a=TAU*(i+.33)/steps,r=Math.sin(a),q=Math.cos(a),normal=q*sn+r*cs,horiz=q*cs-r*sn
     ring.push([...screen(x+r*rx,y,z+q*rz),(.71+.31*normal-.21*horiz)*fl,r*rx,y,q*rz])
    }
    if(prev)for(let i=0;i<steps;i++){
     const n=(i+1)%steps
     tri(prev[i],prev[n],ring[i],paint,part);tri(ring[i],prev[n],ring[n],paint,part)
    }
    prev=ring
   }
  }
  function oval(x,y,z,w,h,b,col){
   volume([[-1,.01],[-.76,.68],[0,1],[.75,.69],[1,.01]].map(([t,k])=>[x,y+t*h,z,k*w,k*b,1-.28*t]),col,12)
  }
  function stripe(x,y,w){return (Math.floor(x/w)&1)+(Math.floor(y/w)&1)}
  function check(x,y,col){return [9,col===6?45:col===50?16:7,col][stripe(x+1,y,3.8)]}
  function inner(x,y){
   if(tee===6||tee===8)return check(x,y,tee===6?50:6)
   if(tee===7)return stripe(x,y,1.8)===1?2:9
   if(hood&&y<34&&Math.abs(Math.abs(x)-2)<.55)return 2
   return shirt
  }
  for(const side of [-1,1]){
   const k=side*stride,up=Math.max(0,lift*side),T=side*5.45,spread=side*(f?0:1.05)
   const toe=k*14-up*7,ank=90-up*7-Math.abs(k)*2,knee=k*7+up*7
   const h=70+bob-up*3,loose=p===4||p===6||p===3
   const leg=(x,y,z)=>{
    if(shorts&&y>=63)return y<76?0:y<81&&((y|0)%3)?6:2
    if(p===10&&y>61&&y<76&&z>2)return 60
    if((p===6||p===5)&&side*x>3.7&&Math.abs(z)<2)return p===6?2:19
    if(p===4&&side*x>4&&y>57&&y<66)return y<59||Math.abs(z)>3?10:27
    if(p===2&&y>63&&y<78&&Math.cos(.8*y+x*.35+side*7)>.91)return 13
    return pant
   }
   let R=loose?6:5.1
   volume([[side*5,44+bob,0,4,4],[side*5,49+bob,0,5.75,6.6],[T,55+bob,knee*.23,R+.45,6.1],
    [T,h-8,knee*.66,R,5.75],[T,h-7,knee*.71,R+.42,5.9,.86],[T,h-5,knee*.78,shorts?3.5:R-.15,5,1.08],
    [T,h-2,knee,shorts?3.5:R,5,.88],[T,h,knee,shorts?3.6:R+.35,5.6,1.1],
    [T,h+3,knee+.16*(toe-knee),shorts?3.25:R-.2,4.8,.82],
    [T+spread*.65,ank-6,toe*.75+knee*.25,shorts?3:R-.55,4.38],
    [T+spread,ank-4,toe,shorts?3:R+.05,4.8,.82],[T+spread,ank-2,toe,shorts?3:R+.2,5.1,1.13],
    [T+spread,ank,toe,shorts?3:R-.4,4.5,.59],[T+spread,ank+.3,toe,0,0]],leg)
   const high=[1,2,3,7].includes(s),sx=T+spread
   volume([[sx,ank-(high?6:1),toe,3.95,4.4],[sx,ank+.35,toe+.6,4.35,5,1.08],
    [sx,ank+2.6,toe+2.28,4.65,7,1.1],[sx,ank+4,toe+2.7,4.78,7.3,.77],
    [sx,ank+5.7,toe+2.7,4.75,7.3,.9],[sx,ank+6,toe+2.7,0,0,.52]],(x,y,z)=>{
     if(y>=ank+4)return [1,3].includes(s)?1:2
     if(z>3&&y<ank+2&&Math.abs(x)<2.6)return s===3?3:2
     if(s===4&&z>0&&z<1&&y<ank+4)return 60
     if(s===2&&Math.abs(z)<2&&y>ank-.8&&y<ank+2)return 37
     if(s===8&&Math.abs(x)>2.7&&Math.abs(z)<3&&((Math.floor(z+.5*y)&1)===1))return 8
     if(s===7&&Math.abs(z)<3.6)return Math.abs(x)>3.9?2:9
     if((s===6||s===5)&&z>4.1)return 2
     return foot
    })
  }
  const thick=[1,5,8,12,13,2].includes(j)
  const r=plain?9.8:thick?11.8:11.05,end=(j===5?61:j===2?59:j===7?54:plaid?53:50)+bob
  function chest(x,y,z){
   const t=y-bob,w=Math.abs(x)
   if(plain)return inner(x,t)
   if(tee===5&&z>0&&w<3.25&&t<24)return 6
   if(j===8)return t>26+w*.6&&t<31+w*.6?2:t>=31+w*.6&&t<37+w*.6?19:18
   if(j===10)return z>0&&w<.6||t>31&&t<36?2:6
   if(z>0&&w<2.6+(t<27?(27-t)*.33:0))return inner(x,t)
   if(z>0&&Math.abs(w-3.6)<.48)return Math.floor(t)%5===0?4:1
   if(j===1||j===12){
    if(y>end-4)return Math.round(y-end)===-2?2:coat
    if(j===1&&z>0&&Math.abs(x+7)+Math.abs(t-32)<3.6)return 15
    if(z<0&&j===1&&t>27&&t<38&&Math.abs(Math.abs(x)-(37-t)*.48)<1.1)return 47
    if(z>0&&Math.abs(w-(t-38)*.7-5)<.65&&t>39&&t<45)return 47
   }
   if(j===6&&z>0&&x>4&&t>28&&t<36&&Math.abs(x-7+((t%4)-2)*.7)<1.22)return 40
   if(plaid)return check(x,t,coat)
   if(j===7&&Math.cos(t+.82*x)>.92)return 37
   if(j===4){
    if(z>0&&ln(x-6,t-28)<1.9)return 6
    if(z>0&&ln(x+7,t-32)<1.55)return 5
    if(z<0&&t>27&&t<38&&w<7)return w>5||t<29||t>36?13:7
    if(y>end-3)return 46
   }
   if([0,2,4,5,11,13].includes(j)){
    if(t<26&&j===13)return 47
    if(t>26&&t<28&&[0,4,11].includes(j))return 13
    if(z>0&&w>4.5&&w<9.5){
     let k=t-30
     if(t>42&&[2,5].includes(j))k=t-44
     if(k>=0&&k<6){if(k<1.6&&Math.abs(w-7)<1)return 4;return k<2||k>5||w>9||w<5?9:coat}
    }
   }
   return coat
  }
  volume([[0,19+bob,0,3,3],[0,21+bob,0,8,5.6,1.08],[0,24+bob,0,r,6.5],[0,32+bob,.3,r,7.45],
    [0,39+bob,0,r-.5,7.5,.92],[0,end-6,0,r+.12,8.5,1.06],[0,end-4,0,r+.25,8.65,.86],
    [0,end-3,0,r-.3,8.45,1.08],[0,end,0,r,8.6,.83],[0,end+.4,0,.1,.1,.58]],chest,24)
  oval(0,20+bob,0,4.8,5,4.5,0)
  if(hood){oval(0,24.6+bob,-5.7,9,6,4.2,shirt);for(const side of [-1,1])oval(side*5.5,22+bob,0,3.2,2.4,6.8,shirt)}
  for(const side of [-1,1]){
   const arm=side===1,reach=-side*stride*(arm?6:11),bend=arm?1.4:2.4
   const X=side*(r+.3),Y=53+bob-Math.abs(reach)*.19,fx=X+side*1.05,fw=reach+bend
   const sleeve=plain||vest?(tee===5?6:shirt):j===1?47:coat
   const bare=(plain||vest)&&[0,4,5,8].includes(tee)||j===9&&tee===0
   function cloth(x,y,z){
    if(bare&&y>Y-(tee===5||tee===8||plaid?11:15))return 0
    if(j===10&&side*x>2&&Math.abs(z)<1.7)return 2
    if(j===8)return y<31?18:y<34?2:19
    if(j===7&&y<30)return 37
    if((j===1||j===12)&&y>Y-5)return y>Y-4&&y<Y-3?2:coat
    if(plaid||((plain||vest)&&[6,8].includes(tee)))return check(z,y-bob,plaid?coat:tee===6?50:6)
    return sleeve
   }
   let b=thick?5.15:4.65,m=bare?2.95:b
   volume([[X,21+bob,0,0,0],[X,23+bob,0,b*.87,b],[X,28+bob,reach*.21,b,b+.34,1.1],
    [fx,35+bob,reach*.41-1,b-.3,b,.89],[fx,37+bob,reach*.45-1,b+.17,b+.2,1.13],[fx,39+bob,reach*.55-1,m,m,.78],
    [fx,42+bob,reach*.67,m+.33,m+.54,1.09],[fx,Y-6,fw-.7,m,m,.88],[fx,Y-4,fw,m+.16,m+.17,1.07],
    [fx,Y-3,fw,m-.77,m-.52,.81],[fx,Y-1,fw,m-.6,m-.39,.92],[fx,Y-.65,fw,0,0]],cloth)
   const hand=arm?fx+1:fx
   if(arm){
    const leather=[9,20,30][bag],strap=[6,23,11][bag],y=Y+13,z=fw+reach*.22
    const xx=hand+2
    for(const k of [-1,1])for(let n=0;n<8;n++)oval(hand+.14*n,Y+2+n,fw+k*.98*n,.8,1.3,1.14,strap)
    const w=bag===0?12:11,h=bag===2?7.3:6.4
    volume([[xx,y-h,z,.2,.3],[xx,y-h+.45,z,4,w-2,1.13],[xx,y-h+2,z,5,w-.5],
     [xx,y,z,5.5,w,1.04],[xx,y+h-1,z,5.4,w-.1,.77],[xx,y+h,z,4.3,w-1,.57],[xx,y+h+.1,z,.1,.12]],(x,t,v)=>{
     if(Math.abs(Math.abs(v)-5)<1.48)return bag&&Math.abs(t-y)<1.4?5:strap
     if(t<y-h+1.9)return bag===0?60:strap
     if(bag===0&&Math.abs(v)>w-2.25&&Math.abs(x)>2)return 3
     if(bag&&t<y-2)return bag===2?11:48
     return leather
    },24)
   }
   oval(hand,Y+1.4,fw,3.12,3.92,3.04,(x,v,z)=>v>Y+2.35&&Math.floor(z+4)%2===0?42:0)
   oval(hand-side*1.8,Y+1,fw+2.05,1.9,2.42,1.6,0)
  }
  // Head, brim, ear, brow and nose all share the same heading.
  const y=12+bob
  oval(0,y,-.55,7.42,8.9,7.65,(x,v,z)=>z<-.78||v<y-2?1:0)
  oval(0,y+3.49,3.18,5.66,5.88,5.12,0)
  for(const side of [-1,1]){
   oval(side*6.53,y+2,1,1.41,2.09,1.55,0)
   oval(side*3,y+.58,7.42,1.68,.78,1.06,1)
   oval(side*3,y+1.85,7.65,.83,.88,.86,1)
  }
  oval(0,y+3.2,8.15,1.33,1.36,1.29,0)
  oval(0,y+6.03,7.61,2.22,.55,.69,53)
  let color=hats[cap],bucket=cap===2||cap===12,baseball=cap<=1||cap===3
  const brim=bucket?10.7:8.43
  volume([[0,y-10,0,1,1],[0,y-9.3,0,5,5],[0,y-7,0,7.44,7.91],[0,y-4,0,8.1,8.25],
   [0,y-3.45,0,brim,brim,.82],[0,y-.61,0,brim,brim],[0,y,0,.1,.1,.46]],(x,t,z)=>{
    if(cap===4&&t<y-3)return 1
    if(cap===3&&t<y-4)return 27
    if(!baseball&&!bucket&&cap<9&&t>y-3&&t<y-2)return cap===5?8:cap===6?45:cap===7?30:9
    if(cap<2&&z>7&&Math.abs(x)<1.7&&t<y-2.6)return 2
    return color
   })
  if(baseball||bucket)oval(0,y-1.6,7.3,7.24,1.21,baseball?6.7:4,color)
  if([4,9,11].includes(cap))for(let i=0;i<11;i++){
   let t=i*TAU/11;oval(6*Math.cos(t),y-6,6*Math.sin(t),2.65,3.9,2.66,1)
   if(cap===11&&Math.sin(t)<.05)oval(8*Math.cos(t),y+1,-6,2,8,2,1)
  }
  // Pixel outlines outside the silhouette and at real depth discontinuities.
  for(let i=W+1;i<Z.length-W-1;i++){
   const off=i*4,other=[i-1,i+1,i-W,i+W]
   if(!parts[i]){
    if(other.some(k=>parts[k]))pixels.set([24,16,27,255],off)
   }else if(other.some(k=>parts[k]!==parts[i]&&Z[k]>Z[i]+2.5)){
    for(let h=0;h<3;h++)pixels[off+h]*=.49
   }
  }
  g.putImageData(im,0,0)
  // Register the original writer's jaw, eyes and ears under interchangeable hats.
  if(original?.width&&d<=4){
   g.save();g.translate(48,14+bob);if(d===3||d===4)g.scale(-1,1)
   const profile=d===0||d===4
   g.imageSmoothingEnabled=false
   if(d===2)g.drawImage(original,40,29,39,26,-7,0,15,10)
   else if(profile)g.drawImage(original,37,300,43,22,-7,0,17,9)
   else g.drawImage(original,44,846,44,23,-7,0,17,9)
   g.fillStyle='#291a22'
   if(d===2){g.fillRect(-4,2,2,1);g.fillRect(2,2,2,1);g.fillRect(-2,6,4,1)}
   else {g.fillRect(profile?5:1,2,2,1);g.fillRect(profile?4:3,6,4,1)}
   if(!profile&&d!==2)g.fillRect(6,2,2,1)
   g.restore()
  }
  return C
 }
 function pose(a,d,f){
  const key=a.join('.')+'/'+d+'/'+f
  if(!cache.has(key)){
   if(cache.size>=100)cache.delete(cache.keys().next().value)
   cache.set(key,render(a,d,f))
  }
  return cache.get(key)
 }
 function draw(g,h,a){
  const c=pose(a,h.dir,h.walking?1+Math.floor(h.cycle)%4:0)
  g.imageSmoothingEnabled=false;g.drawImage(c,-81,-163.69,162,182.25)
 }
 return {pose,draw,W,H}
}
