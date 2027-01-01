// Writer 00. The four indices are cap, bomber, denim and bag. No price or ownership.
function writer00Art(sheet,room,bags,canvas){
 const W=147,H=203, S=7/8
 const presets=[[0,0,0],[1,1,1],[2,2,2],[3,3,3],[2,2,3],[0,1,3]]
 const labels=[['Mattone','Senape','Navy','Avorio'],['Arancio','Oliva','Bordeaux','Nero'],['Blu','Azzurro','Antracite','Sabbia'],['Sport','Workwear','Military']]
 const ramps={
  red:['130f19','35101b','5b1722','8c2530','b54641','e08269'],
  olive:['100f14','232212','393916','62602a','8a8646','bcb16b'],
  navy:['110f1b','1a1b30','292c48','39466e','59678e','8894ab'],
  sand:['18131b','432d24','795541','ab805d','d0a978','efd19f'],
  light:['1d1720','3c3742','6c717f','939eae','c2cdda','f4f3ea'],
  coal:['100e14','1f1b22','38323c','514853','716471','a38c86'],
  gold:['270e14','532412','98501c','c88226','eda544','ffcd82'],
  ivory:['21141c','573a36','9d7763','d3ae92','f2d5b8','fff2da'],
  rust:['1a1016','582514','9e471f','d16b2b','ed914a','ffca80'],
  black:['0c0b10','151317','242125','383337','514b4c','766967'],
  blue:['16111b','302735','504c5a','6e6c81','9292a2','c1bac0']
 }
 for(const p in ramps)ramps[p]=ramps[p].map(s=>[0,2,4].map(o=>parseInt(s.slice(o,o+2),16)))
 const order=[[null,'gold','navy','ivory'],['rust','olive','red','black'],['blue','light','coal','sand']]
 function tint(v,k,name,t){
  const stops=ramps[name],q=Math.min(4.999,Math.max(0,t)),i=q|0,f=q-i
  for(let j=0;j<3;j++)v[k+j]=Math.round(stops[i][j]*(1-f)+stops[i+1][j]*f)
 }
 function inside(poly,x,y){let ok=false
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
   const [u,v]=poly[i],[m,n]=poly[j];if((v>y)!=(n>y)&&x<(m-u)*(y-v)/(n-v)+u)ok=!ok
  }
  return ok
 }
 const atlas=canvas(4*W,8*H).getContext('2d',{willReadFrequently:true})
 atlas.imageSmoothingQuality='high';atlas.imageSmoothingEnabled=true;atlas.drawImage(sheet,0,0,W*4,H*8)
 // Anchor coordinates are in the 168 by 232 screen grid. Locked SE idle proof.
 const cloth={
  cap:[[67,21],[114,21],[114,43],[100,43],[96,46],[89,45],[82,44],[75,46],[68,47]],
  jacket:[[45,94],[56,64],[78,55],[81,60],[86,66],[88,79],[89,100],[87,111],[86,119],[76,118],[66,121],[63,120],[49,121]],
  right:[[93,65],[94,61],[100,59],[111,61],[118,104],[115,117],[107,118],[102,116],[99,101],[97,84]],
  pants:[[66,122],[75,118],[85,124],[91,126],[99,123],[105,116],[106,124],[110,138],[116,163],[111,196],[105,196],[98,201],[97,204],[91,202],[85,202],[80,202],[70,206],[59,206],[56,187],[60,180],[72,180],[78,179],[82,176],[85,169],[85,157],[82,151],[74,147],[70,136],[66,133]]
 }
 const hand=[[53,128],[54,126],[64,126],[66,130],[65,131.5],[63,131],[62.5,135.5],[58,135.5],[54,134],[53,132]]
 const cut=[[25,121],[52.3,124],[55,129],[65,129],[68,136],[70,142],[75,146],[80,150],[85,153],[86,169],[82,177],[76,181],[64,181],[57,180],[24,180]]
 // Center of grip, bag silhouette bounds, depth (0 front, 1 far, 2 at side), far leg limit.
 const poses=[
 [[86,129,55,120,143,179,0],[101,126,68,134,141,175,0],[88,125,55,121,139,174,0],[75,126,50,116,140,175,0]],
 [[59,131,29,85,141,180,0],[70,132,40,96,145,181,0],[59,126,29,86,138,174,0],[54,123,25,81,135,169,0]],
 [[54,132,34,67,153,183,0],[54,131,34,67,151,182,0],[52,126,33,65,146,178,0],[54,128,34,66,148,180,0]],
 [[58,128,40,70,145,175,1,62],[49,120,18,70,136,172,1,70],[54,120,29,76,133,168,1,61],[62,119,43,89,132,165,1,57]],
 [[86,131,49,116,144,181,2],[81,128,45,112,139,175,2],[91,121,58,125,133,170,2],[98,124,67,133,140,175,2]],
 [[111,127,99,134,141,173,1,102],[101,120,81,133,134,168,1,106],[109,121,87,140,134,168,1,104],[116,124,92,145,135,171,1,91]],
 [[113,132,98,134,148,183,0],[112,128,96,133,144,178,0],[115,125,99,136,141,173,0],[113,128,98,134,147,180,0]],
 [[100,128,82,139,142,177,0],[108,122,93,145,136,171,0],[101,122,79,141,135,169,0],[92,125,72,136,140,175,0]]
 ]
 const crown=[[26,23,20,23],[26,23,20,23],[26,23,20,23],[26,23,20,23],[26,23,20,23],[26,23,20,23],[26,23,20,23],[26,23,20,23]]
 const other=[
 [[0,0],[55,128],[0,0],[0,0]],[[112,126],[0,0],[114,124],[129,124]],
 [[108,129],[110,117],[109,123],[110,129]],[[106,128],[115,118],[101,124],[91,129]],
 [[83,129],[93,123],[71,120],[53,124]],[[66,129],[70,126],[55,123],[43,119]],
 [[57,128],[56,126],[58,125],[55,123]],[[63,120],[42,121],[68,126],[0,0]]
 ]
 const soles=[[[198,198],[190,182],[183,184],[176,196]],[[199,196],[182,200],[180,192],[176,202]],[[200,199],[176,204],[172,195],[203,178]],[[197,199],[193,174],[174,191],[204,181]],[[198,198],[193,181],[182,194],[205,179]],[[198,194],[179,196],[184,193],[181,203]],[[197,198],[178,202],[193,175],[202,178]],[[198,194],[183,202],[195,176],[178,203]]]
 const cache=new Map()
 function template(d,f){
  const id=d*4+f
  if(cache.has(id))return cache.get(id)
  const base=atlas.getImageData(f*W,d*H,W,H),v=base.data
  const [gx,gy,l,r,top,bottom,depth,edge]=poses[d][f],[ox,oy]=other[d][f],cap=crown[d][f]
  const labels=new Uint8Array(W*H),bag=new Uint8Array(W*H),active=[],fixed=id===4
  const val=new Float32Array(W*H)
  for(let n=0;n<W*H;n++){
   const k=n*4,x=(n%W+.5)/S,y=((n/W|0)+.5)/S,R=v[k],G=v[k+1],B=v[k+2],a=v[k+3],L=(3*R+5*G+2*B)/10
   const near=y<=gy+5&&y>=gy-12&&Math.abs(x-gx)<6.6&&R>G*1.17&&G>B*1.04
   const free=Math.abs(x-ox)<7.8&&y>=oy-8.6&&y<oy+12&&R>G*1.21&&G>B*1.04
   const denim=B>=R-4&&B>=G-2
   let part=0
   if(fixed){
    if(inside(cloth.pants,x,y)&&R-B<32&&R-G<28&&!(y>196&&R>B+8&&R>85)&&!(x<78&&y<150&&R>B+16))part=3
    if((inside(cloth.jacket,x,y)||inside(cloth.right,x,y))&&R>B+17&&G>B*.93&&G<R*.86)part=2
    if(inside(cloth.cap,x,y)&&R>B+16&&R>G*1.25&&!(L>150&&R-B<58))part=1
    if(inside(cut,x,y)||x>30&&x<80&&y>130&&y<180&&R-G>38&&B>G*.77)bag[n]=1
    if(inside(hand,x,y))bag[n]=2
   }else{
    const strap=R>G*1.35&&R>B*1.12&&B>=G*.77
    const hide=depth===1&&(d===3?x>edge:x<edge)||depth===2
    const inZone=x>l-2&&x<r+2&&y>gy-3&&y<=bottom+2
    const body=inZone&&y>top-3&&(!hide||(!denim&&B>G*.79&&R>G*1.04))
    const bagPixel=inZone&&(strap||body||(!denim&&y>gy+4&&B>=G*.84&&R>G*1.09))
    if(bagPixel&&!denim)bag[n]=1
    if((near&&!(d===4))||free||depth&&a>9&&(!bagPixel||denim))bag[n]=2
    if(y<cap+23&&R>G*1.32&&B>=.76*G&&R>B+11&&!(L>150&&R-B<58))part=1
    else if(y>cap+25&&y<cap+103&&R-G>25&&G>B*1.04&&R-B>37&&!near&&!free&&
       !(y<cap+34&&Math.abs(x-84)<13&&d<=4)&&!(d===2&&Math.abs(x-84)<7&&y<cap+92)&&!(d===1&&x>88&&x<96&&y<cap+91)&&!(d===3&&x>71&&x<79&&y<cap+91))part=2
    else if(y>cap+83&&y<soles[d][f][x<84?0:1]+8&&(!bagPixel||denim)&&
       (denim||(B>=G-4&&R<B+22&&y>cap+105&&y<soles[d][f][x<84?0:1]-1)))part=3
    if((bagPixel&&!denim)||near||free)part=0
   }
   if(a&&part){
    labels[n]=part;active.push(n)
    val[n]=part===1?(L-16)/32:part===2?(L-17)/43:(L-17)/36
   }
  }
  const t={base,labels,bag,active,val};cache.set(id,t);return t
 }
 function paintBag(out,im,d,f,model,pants){
  const [gx,gy,l,r,top,bottom,depth]=poses[d][f],fixed=d===1&&!f
  const {bag}=template(d,f),v=im.data
  const fingers=[]
  for(let n=0;n<bag.length;n++){
   if(!bag[n])continue
   const k=n*4,x=(n%W+.5)/S,y=((n/W|0)+.5)/S
   if(bag[n]===2){fingers.push(n);continue}
   const knee=fixed&&x>=(y<151?67-.12*(y-135):64-(y-151)*.13)
   if(knee){
    tint(v,k,order[2][pants],1.8+(x-67)*.055);v[k+3]=253
   }else v.fill(0,k,k+4)
  }
  out.putImageData(im,0,0)
  const width=fixed?(model===1?.277:.29):Math.max(43,r-l+4)/226
  const height=fixed?(model===1?.282:.29):((bottom-gy+3)/180)
  out.save();out.scale(S,S);out.translate(gx,gy)
  if(d>=5||d===3)out.scale(-1,1)
  out.imageSmoothingEnabled=true;out.imageSmoothingQuality='high'
  out.drawImage(bags[model],-184*width,(fixed?-33:-39)*height,368*width,240*height)
  out.restore()
  const merged=out.getImageData(0,0,W,H)
  for(const n of fingers){
   const k=n*4
   if(fixed||v[k+3]||!depth)merged.data.set(v.subarray(k,k+4),k)
  }
  out.putImageData(merged,0,0)
 }
 function pose(a,d,f,c=canvas(W,H)){
  const {base,active,labels,val}=template(d,f)
  const g=c.getContext('2d',{willReadFrequently:true}),im=g.createImageData(W,H)
  im.data.set(base.data)
  for(const n of active){
   const p=labels[n]-1
   if(a[p])tint(im.data,n*4,order[p][a[p]],val[n])
  }
  if(a[3])paintBag(g,im,d,f,a[3],a[2]);else g.putImageData(im,0,0)
  return c
 }

 const portraits=[]
 function hd(model){
  if(portraits[model])return portraits[model]
  const c=canvas(650,801),g=c.getContext('2d')
  g.drawImage(room,654*model+1,0,650,801,0,0,650,801)
  const base=g.getImageData(0,0,650,801),v=base.data,active=[]
  const hat=[[320,170],[421,170],[420,218],[397,214],[386,218],[365,218],[354,214],[343,218],[324,224]]
  const left=[[265,411],[272,317],[300,272],[344,242],[353,261],[366,271],[374,326],[374,417],[316,424],[308,414],[278,418]]
  const right=[[373,252],[409,267],[446,376],[440,412],[410,413],[390,328],[381,269]]
  const legs=[[312,424],[332,416],[362,431],[385,434],[412,410],[419,445],[421,461],[438,521],[436,572],[426,603],[435,622],[434,646],[411,648],[394,658],[380,659],[371,624],[382,611],[385,556],[390,536],[377,489],[368,526],[361,560],[357,605],[362,640],[355,653],[334,655],[301,674],[293,645],[294,611],[300,594],[309,452]]
  const mask=[
   [[195,437],[296,438],[316,452],[339,497],[358,509],[368,530],[367,566],[359,583],[348,592],[275,597],[195,595]],
   [[195,437],[296,438],[316,449],[339,493],[357,493],[364,501],[379,544],[379,579],[352,599],[195,600]],
   [[195,437],[296,438],[316,449],[340,493],[366,494],[390,544],[389,603],[195,603]]
  ][model]
  for(let y=170;y<675;y++)for(let x=265;x<448;x++){
   const k=(y*650+x)*4,R=v[k],G=v[k+1],B=v[k+2],L=(3*R+5*G+2*B)/10
   if(y<225&&inside(hat,x,y)&&R>G*1.17&&R-B>18&&!(L>158&&R-B<60))active.push([k,0,(L-15)/31])
   if(y>=242&&y<=424&&(inside(left,x,y)||inside(right,x,y))&&R>=G-5&&R<G*1.28&&G>B*1.19&&B<112)active.push([k,1,(L-12)/29])
   if(y>=411&&inside(legs,x,y)&&!inside(mask,x,y)&&R>G+6&&G>B+5&&R<G*1.63)active.push([k,2,(L-18)/47])
  }
  return portraits[model]={base,active}
 }
 function portrait(a,c=canvas(650,801)){
  const {base,active}=hd(a[3]),g=c.getContext('2d'),img=g.createImageData(650,801)
  img.data.set(base.data)
  for(const [k,p,value] of active)if(a[p]!==[0,1,3][p])tint(img.data,k,order[p][a[p]],value)
  g.putImageData(img,0,0)
  return c
 }
 return {pose,portrait,presets,labels,W,H}
}
