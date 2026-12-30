// FAT LIFE · Props V3 · 30.12.26. Walkable litter and weeds use the same
// retained terrain tiles as the road. They are behind walls, cutaways,
// actors and fences. No per-frame scatter, no additional collision cells.
function makeMargins({lots, sites, images, layer}) {
 // The four profiles are front, right side, rear, left side. Intensities
 // govern the length of the patches and the gaps, not a row of fixed props.
 const profiles = [
  [[.68,.78,.85,.58],1.22,[24,19,23,21]], // courts
  [[.63,.69,.78,.64],1.4,[24,24,19,23]],  // Willow
  [[.93,.74,.92,.72],.89,[19,23,20,24]],  // laundry and records
  [[.47,.52,.76,.58],1.08,[24,19,23]],    // school
  [[.61,.71,.83,.68],1.22,[24,19,21,20]],// Cypress
  [[.86,.94,.95,.72],.97,[20,19,23,24]], // Rivera
  [[.93,.95,.88,.84],1,[19,20,21,24]],   // hardware
  [[.83,1,.91,.89],1.11,[22,21,20,19]],  // Ramos
  [[.81,1,.98,.85],1.18,[20,21,22,24]]   // freight
 ]
 // Scan both faces of the street along the block perimeter. The centre
 // of each gutter sits just below the pavement, 16 HD pixels lower.
 const masks=[
  [0,104,115,125,105,163,211],[1,395,114,135,107,449,213],
  [2,719,158,124,59,780,211],[3,1021,162,142,55,1055,210],
  [4,74,421,180,105,155,517],[5,384,404,166,132,459,525],
  [6,690,399,173,137,763,526],[7,994,431,193,103,1037,525],
  [8,104,677,121,170,162,836],[9,388,732,158,109,467,831],
  [10,688,680,185,169,741,838],[11,1017,676,146,174,1082,841],
  [12,75,1039,154,91,150,1107],[13,391,1039,160,101,449,1111],
  [14,696,1060,162,72,751,1108],[15,1015,1042,155,95,1051,1127]
 ]
 const grass=[], patches=[],buckets=new Map(),reports=[],recent=new Map()
 const SMALL=['P62','P63','P64','P66','P69','P70','P71','P72','P73','P75','P80']
 const scraps={
  19:['P73','P70','P75','P63','P64','P74'],20:['P77','P80','P66','P71','P75'],
  21:['P63','P64','P80','P75'],22:['P89','P90','P92','P63','P64'],
  23:['P62','P69','P71','P72','P66','P63'],24:['P75','P80','P73','P71','P64']
 }
 const rnd=s=>()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}
 let r,report
 const between=(a,b)=>a+(b-a)*r(),pick=a=>a[Math.floor(r()*a.length)]
 const project=(x,y,elevation)=>[Math.round(128*(x-y)),Math.round(64*(x+y))+elevation]
 const grid=512,cell=(x,y)=>Math.floor(x/grid)+4096*Math.floor(y/grid)
 const insert=(kind,x,y,radius,info)=>{
  const o={kind,x,y,radius,...info}
  patches.push(o)
  if(kind==='weeds'){if(report)report.weeds++;return}
  const k=cell(x,y)
  if(!buckets.has(k))buckets.set(k,[])
  buckets.get(k).push(o)
  if(report)report[kind]++
 }
 // Downsample the transparent atlas only once, keeping the root pivots.
 function atlas(){
  // Match the olive-to-straw palette of the Big Sal reference. Very
  // fine translucent blades must survive the 2x mobile downsample.
  const source=layer(images.erbe.naturalWidth,images.erbe.naturalHeight)
  const src=source.getContext('2d',{willReadFrequently:true})
  src.drawImage(images.erbe,0,0)
  const row=src.getImageData(0,0,source.width,source.height),pixels=row.data
  const olive=[[29,25,26],[46,46,24],[83,96,39],[129,143,54],[174,177,70],[219,195,102],[250,228,147]]
  for(let n=0;n<pixels.length;n+=4){
   if(!pixels[n+3])continue
   const intensity=pixels[n]*.3+pixels[n+1]*.58+pixels[n+2]*.12
   const k=Math.max(0,Math.min(6,Math.floor((intensity-21)/18)))
   const color=olive[k]
   pixels[n]=color[0];pixels[n+1]=color[1];pixels[n+2]=color[2]
   pixels[n+3]=Math.min(255,pixels[n+3]*1.76)
  }
  src.putImageData(row,0,0)
  for(const [i,x,y,w,h,px,py] of masks){
   const f=68/Math.max(w,h),a=Math.round(w*f),b=Math.round(h*f)
   const node=layer(a,b),q=node.getContext('2d')
   q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high'
   q.drawImage(source,x,y,w,h,0,0,a,b)
   q.drawImage(source,x,y,w,h,0,0,a,b)
   grass[i]={node,w:a,h:b,dx:(x-px)*f,dy:(y-py)*f}
  }
 }
 function tuft(x,y,elev,width,variants,slope,side,group){
  const k=pick(variants)
  const flip=k<12?r()<.47:(k===15?slope>0:slope<0)
  const [u,v]=project(x,y,elev)
  insert('weeds',u,v,112,{k,width:Math.min(63,width*1.35),flip,slope,seed:r()*4294967296,side,group,wx:x,wy:y})
 }
 function weedPatch(at,t,d,elevation,sz,lean,group,count,stems){
  // The tufts share the same broken seam, with smaller offshoots on it.
  const [x,y]=at(t,d)
  const variants=stems|| (sz<24?[0,1,2,3,4,5]:[4,5,6,7,9,10,12,13,14,15])
  tuft(x,y,elevation,sz,variants,lean,d,group)
  for(let n=1;n<count;n++){
   const tt=t+(n%2?1:-1)*between(.13,.25)*Math.ceil(n/2)
   const [a,b]=at(tt,d+between(-.015,.015))
   tuft(a,b,elevation,Math.max(9,sz*between(.32,.68)),[0,1,2,3,5,7,9],lean,d,group)
  }
 }
 function litter(x,y,z,id,flip,scale,alpha,turn=0){
  const [u,v]=project(x,y,z),big=id.charAt(0)==='C'
  // Keep the recognisable newspaper, flyers and large boxes apart.
  if(!big){
   if(id==='P77'||id==='P74'||id==='P89'||id==='P90'||id==='P92'||id==='P73'){
    const last=recent.get(id)||[]
    const conflict=last.some(([a,b])=>Math.hypot((u-a)*.8,v-b)<515)
    if(conflict||Math.cos(v*249+u)>.35)id=['P62','P66','P63','P64','P75','P70','P71','P69'][Math.abs((u*13+v*91)%8)]
    else{last.push([u,v]);recent.set(id,last)}
   }
   if(id==='P77')turn*=.24
  }
  insert(big?'bands':'singles',u,v,big?325:76,{id,flip,scale,alpha:Math.min(1,alpha*1.14),turn})
 }
 function grit(x,y,z,lean,size,specks){
  const [u,v]=project(x,y,z)
  insert('dust',u,v,size+42,{lean,size,specks,seed:r()*4294967296})
 }
 function scatter(at,lo,hi,profile,lean,depth,road,level,category,anchor=false){
  const z=road?16:0,sign=lean<0?-1:1,span=hi-lo

  const style=category||pick(profile),bend=lean*between(.91,1.08)
  const c=(lo+hi)/2
  // One dominant accumulation, a few torn ends, a trail of smaller items.
  if(span>1.3||anchor){
   const [x,y]=at(c,depth)
   const key='C'+style+(span>1.75?'a':'c')
   const angle=span>1.75?between(-.04,.04):sign*between(.17,.33)
   litter(x,y,z,key,sign<0,Math.min(1.04,span/(span>1.75?2.36:1.75)),between(.83,1),angle)
  }
  const n=Math.round(span*between(1.7,3.8)*level)
  for(let j=0;j<n;j++){
   const t=between(lo,hi),thickness=.06+.19*Math.max(0,1-2*Math.abs(t-c)/span)
   const d=road?Math.max(.048,Math.min(.78,depth+between(-.09,thickness*1.35))):depth+between(-.11,.1)
   const [x,y]=at(t,d),id=pick(r()>.23?scraps[style]:SMALL)
   // These are already sized against a 48 px writer.
   litter(x,y,z,id,false,1,between(.74,1),between(-.68,.68))
  }
  for(let j=0;j<span*2.35;j++){
   const [x,y]=at(between(lo,hi),depth+between(-.06,.08))
   grit(x,y,z,bend,between(24,62),Math.ceil(between(13,44)*level))
  }
 }
 // The richer fronts retain their original focal objects. Keep the centre
 // of the junctions, the paint at crossings and the approach to doors open.
 function edge(a,i,dir,markers){
  const horizontal=!(dir%2),s=dir<2?1:-1,L=horizontal?a.w:18
  const baseX=a.x-2,baseY=a.y-16
  const at=(t,d)=>horizontal?[baseX+t,dir===0?a.y+2+d:baseY-d]:[dir===1?baseX+a.w+d:baseX-d,baseY+t]
  const lean=horizontal?.5:-.5
  const [strength,growth,materials]=profiles[i],rate=strength[dir]
  r=rnd(19851109+Math.imul(52391,i*4+dir))
  report={lot:i,side:['front','right','rear','left'][dir],length:L,bands:0,dust:0,weeds:0,singles:0}
  reports.push(report)
  const gates=[]
  if(dir===0)gates.push([.2,1.95])
  if(dir===1)gates.push([16.1,17.84])
  if(dir===0&&i===2)gates.push([18.95,20.8])
  if(dir===2&&i===6)gates.push([23.05,24.8])
  if(dir===2){
   for(const b of lots)if(b.y===a.y-22)gates.push([b.x-a.x+.25,b.x-a.x+1.94])
  }
  if(dir===3){
   for(const b of lots)if(b.y===a.y&&b.x+b.w+4===a.x)gates.push([16.12,17.84])
  }
  const free=(t,pad=0)=>t>.18+pad&&t<L-.18-pad&&gates.every(([a,b])=>t<a-pad||t>b+pad)
  // The anchor coordinates are taken from the props already installed.
  const piles=[]
  for(const obj of markers){
   const t=horizontal?obj.x-baseX:obj.y-baseY
   const d=s*(horizontal?obj.y-at(t,0)[1]:obj.x-at(t,0)[0])
   if(d>-1.2&&d<1.6&&free(t,.1))piles.push(t)
  }
  // Fragment each edge into clusters separated by quieter stretches.
  const runs=[]
  let t=between(.25,1.98)
  for(let n=0;t<L-.38&&n<28;n++){
   if(!free(t,.05)){t+=.21;continue}
   let end=Math.min(L-.3,t+between(.7,4.52)*rate*(r()<.21?1.52:1))
   for(const [l] of gates)if(l>t&&l<end+.08)end=l-.12
   if(end-t>.44)runs.push([t,end])
   t=end+between(.34,2.4)/rate*(r()<.19?1.7:1)
  }
  for(const point of piles){
   if(!free(point,.53)||runs.some(([a,b])=>point>a-.6&&point<b+.6))continue
   runs.push([point-.51,point+.52])
  }
  // A directed run in front of the hardware store leaves its door clear.
  if(i===6&&dir===0)runs.splice(0,runs.length,[2.19,3.51],[4.15,6.42],[7.12,9.54],[10.63,11.74],[13.07,15.85],[16.49,17.08],[18.37,21.7])
  let last
  for(const [lo,hi] of runs){
   let mat=pick(materials)
   if(mat===last)mat=pick(materials.filter(k=>k!==last))
   last=mat
   const near=piles.some(t=>t>lo-.37&&t<hi+.37)
   scatter(at,lo,hi,materials,lean,between(.094,.199),true,(near?1.15:.99)*between(.78,1.25),mat)
   if(hi-lo>3.1){
    const l=lo+between(0,.35),w=between(.42,1.11)
    scatter(at,l,l+w,materials,lean,between(.26,.41),true,.67,pick(materials))
   }
   if((r()<.49&&hi-lo>1.3)||near){
    const p=between(lo,hi)
    scatter(at,Math.max(lo,p-between(.56,1.06)),Math.min(hi,p+between(.41,1.16)),materials,lean,-.17,false,.86,mat)
   }
   if(r()<.7){
    const [x,y]=at(between(lo,hi),between(.5,1.18))
    litter(x,y,16,pick(SMALL),false,1,between(.65,1),between(-.75,.75))
   }
  }
  // Distant single scraps, separate from the dense strips. No props
  // are generated in the centre of either lane or on the crossings.
  for(let p=between(0,2);p<L-.25;p+=between(.82,2.5)/rate){
   if(!free(p,.15))continue
   const d=r()<.82?between(.06,.32):-between(.05,.37),[x,y]=at(p,d)
   grit(x,y,d>0?16:0,lean,between(17,42),between(14,32))
   if(r()<.78)litter(x,y,d>0?16:0,pick(SMALL),false,1,between(.68,1),between(-.76,.76))
  }
  // Alternate a weed rooted at the lip, in the gutter, or on an actual
  // transverse joint. Empty sections are independent from litter gaps.
  r=rnd(52022+Math.imul(65719,4*i+dir))
  let dense=between(.4,1.3),end=0
  for(let n=1;n<L;n++){
   if(n>end){end=n+between(1,4.7);dense=r()<.32?.34:between(.88,1.36)}
   if(!free(n,.11))continue
   const p=r(),g=growth*dense
   if(p<.63*g){
    const base=r()<.49
    const u=r()<.59?n:Math.min(L-.4,n+between(-.36,.44))
    weedPatch(at,u,base?.024:-.055,base?16:0,between(18,45)*(r()<.11?1.24:1),lean,'curb',pick([1,1,2,2,3,4]))
   }
   if(r()<.39*g){
    // x or y is integral, including when a shoot follows the joint.
    const d=r()<.6?-1:between(-1.59,-.34)
    if(d===-1)weedPatch(at,n,-1,0,between(16,35),lean,'slab',pick([1,1,2,3]))
    else weedPatch((t,delta)=>at(n+delta,t),d,0,0,between(16,32),-lean,'slab',pick([1,1,2]))
   }
   if(r()<.125*g){
    const [x,y]=at(n,-.85)
    grit(x,y,0,-lean,between(18,41),between(8,21))
   }
  }
  // At least one visible colony even on low-maintenance short sides.
  if(report.weeds===0)weedPatch(at,Math.round(L*.5),-.05,0,35,lean,'curb',3)
 }
 // Service alleys and inner faces cannot be inferred from a rectangular
 // lot. Each segment starts at a building joint. Split them at entrances,
 // fire escapes, loading shutters, the hoop gate and the school steps.
 const toes=[
  // sector, start x,y, end x,y in local tiles, debris family, strength
  [0,0,.082,3.54,.082,20,.78],[0,5.48,.078,8.94,.078,19,.74],
  [0,9.09,-4.88,9.09,-.22,21,1],[0,12.05,.08,16.9,.08,21,.88],
  [0,18.1,-13.7,18.1,-8.4,20,1.1],[0,18.1,-3.86,18.1,-.28,24,.82],
  [0,1.12,-14.26,10.48,-14.26,21,1],[0,12.7,-14.08,17.74,-14.08,20,.77],
  [0,11.86,-13.67,11.86,-11.25,24,.81],
  [1,.28,-5.91,1.15,-5.91,20,.6],[1,2.9,-5.91,4.52,-5.91,19,.86],
  [1,6.1,-13.55,6.1,-6.47,20,1.12],[1,7.88,-9.6,7.88,-1.7,24,.84],
  [1,8.1,.09,11.65,.09,23,.64],[1,14.33,.08,17.86,.08,24,.67],
  [1,18.1,-12,18.1,-1.3,20,1],[1,.47,-14.17,5.72,-14.17,20,.81],
  [1,8.68,-14.18,17.61,-14.18,24,1.1],
  [2,.66,-14.12,16.72,-14.12,21,.93],[2,18.09,-8.88,18.09,-6.11,21,.98],
  [2,.2,.08,1.82,.08,24,.8],[2,4.35,.09,6.1,.09,19,.9],
  [2,-.12,-13.62,-.12,-.75,24,.95],[2,18.12,-13.71,18.12,-9.36,20,1.02],
  [3,.21,.18,5.42,.18,24,1.02],[3,7.67,.17,12.84,.17,23,1.08],
  [3,-.13,-13.81,-.13,-1.04,21,.96],[3,1.2,-14.16,15.77,-14.16,21,1.1],
  [3,18.09,-13.12,18.09,-.47,24,1.2],
  [4,.28,.16,2.86,.16,24,1.14],[4,4.22,.16,6.88,.16,24,1.04],
  [4,-.14,-12.9,-.14,-2.62,24,1.12],[4,.3,-14.14,17.5,-14.14,24,1.01],
  [4,18.12,-13.54,18.12,-.66,24,1.17],
  [5,.36,.078,3.14,.078,24,.68],[5,4.96,.075,9.78,.075,19,.75],
  [5,10.09,-6.74,10.09,-.51,20,1],[5,11.88,-8.96,11.88,-1.45,24,.94],
  [5,9.73,-10.84,10.64,-10.84,21,1],[5,12.56,-10.84,13.8,-10.84,21,.85],
  [5,12.27,.09,14.29,.09,24,.61],[5,16.3,.09,17.91,.09,19,.72],
  [5,18.1,-9.48,18.1,-.51,24,.9],[5,-.1,-6.61,-.1,-.71,21,.8],
  [5,1.2,-7.12,9.27,-7.12,20,.96],[5,9.04,-14.16,13.93,-14.16,21,1.14],
  [6,.1,.09,1.58,.09,24,.76],[6,3.75,.09,7.77,.09,23,.76],
  [6,10.37,.1,14.4,.1,19,.7],[6,16.7,.1,17.86,.1,23,.6],
  [6,5.12,-13.69,5.12,-11.38,20,.9],[6,5.23,-11.12,12.82,-11.12,19,1.08],
  [6,.2,-14.1,4.75,-14.1,21,.76],[6,13.37,-13.13,17.64,-13.13,20,.98],
  [6,18.12,-12.39,18.12,-.42,23,1.06],[6,-.11,-13.38,-.11,-.68,19,.9],
  [7,.4,-14.13,12.78,-14.13,22,.95],[7,13.19,-13.68,13.19,-7.54,22,1.09],
  [7,18.11,-13.68,18.11,-2.4,22,1.17],[7,-.12,-13.43,-.12,-.96,20,.96],
  [8,.57,-14.14,13.75,-14.14,24,.87],[8,14.1,-13.78,14.1,-8.55,19,.74],
  [8,.33,.13,4.82,.13,24,.72],[8,-.12,-13.68,-.12,-.51,24,.88],
  [9,.58,-14.12,9.8,-14.12,20,1.14],[9,10.13,-13.64,10.13,-8.08,20,1.17],
  [9,8.16,-4.41,8.16,-.37,21,1.06],[9,.28,.13,7.61,.13,20,.87],
  [9,-.15,-13.9,-.4,-7.35,21,.94],[9,-.12,-4.7,-.12,-.3,21,.95]
 ]
 function alongWalls(){
  report=null
  for(const [j,[i,x,y,b,c,material,density]] of toes.entries()){
   const site=sites[i],l=Math.hypot(b-x,c-y)
   const dx=(b-x)/l,dy=(c-y)/l
   const at=(t,d)=>[site.x+x+dx*t+dy*d,site.y+y+dy*t+dx*d]
   const lean=dx>.5?.5:-.5
   r=rnd(30311+j*93007)
   for(let p=between(.09,.87);p<l;p+=between(.58,2.24)/density){
    const tall=r()<.36
    weedPatch(at,p,0,0,tall?between(30,53):between(15,35),lean,'wall',pick([1,1,2,2,3,4]),tall?[5,6,8,9,10,11]:null)
    const [u,v]=at(p,.008)
    grit(u,v,0,lean,between(17,45),between(14,32))
   }
   for(let p=between(.3,1.15);p<l-.2;p+=between(2.1,4.7)/density){
    const w=between(.46,1.17)*density
    scatter(at,Math.max(0,p-w),Math.min(l,p+w*.92),[material],lean,.074,false,.69,material)
   }
  }
 }
 // Some weed clumps grow on top of a combined courtyard or playground
 // floor. Their root positions are registered against the HD floor.
 function insets(){
  const nodes=[
   ['01B',.24,-7.44],['01B',4.1,-10.52],['01B',8.65,-9.74],['01B',2.08,-5.33],['01B',7.9,-5.27],
   ['03',6.9,-4.39],['03',9.36,-8.31],['03',10.63,-6.45],['03',14.15,-5.29],['03',13,-1.14],['03',8.2,-1.4],
   ['04',.35,-5.42],['04',.62,-1.21],['04',3.3,-.18],['04',8.56,-.11],['04',12.23,-.2],['04',17.23,-5.69],
   ['05',1.25,-2.03],['05',2.63,-.44],['05',5.95,-.32],['05',6.34,-5.08],['05',8.6,-7.17],['05',15.18,-1.37],
   ['08',1.42,-6.85],['08',7.45,-6.86],['08',12.33,-6.8],['08',15.65,-3.31],
   ['09',5.2,-5.65],['09',5.32,-1.27],['09',11.34,-7.82],['09',13.79,-7.81],['09',12.26,-2.37],
   ['10',8.2,-1.96],['10',8.26,-4.5],['10',10.24,-6.12]
  ]
  r=rnd(145)
  return nodes.map(([id,x,y])=>[id,x,y,pick([4,5,6,7,8,9,10,11,12,14,15]),Math.round(between(23,46))])
 }
 // Selected fissures from the hardware keyframe are kept clear of the doorway.
 function frontage(){
  r=rnd(13597)
  const xy=(x,y)=>[x,y]
  for(const [x,y,z,sz,kind] of [
   [-1,1,0,40,5],[-1.95,.02,0,35,6],[1.09,.08,0,33,8],[2.67,.08,0,40,6],
   [3.25,.04,0,30,1],[3,1,0,32,5],[4,1.93,0,35,4],[5.3,.07,0,20,6],
   [5.93,2.05,16,30,1],[6,1,0,27,9],[7.32,.08,0,32,4],[7.83,.08,0,42,11],
   [8.44,.05,0,28,8],[8.93,1.02,0,34,12],[9.85,1.93,0,28,4]
  ])weedPatch(xy,x,y,z,sz,.5,y<.5?'wall':y>1.8?'curb':'slab',pick([1,2]),[kind])
 }
 let built=false
 function make(markers){
  if(built)return
  atlas()
  lots.forEach((a,i)=>{for(let dir=0;dir<4;dir++)edge(a,i,dir,markers)})
  alongWalls()
  frontage()
  built=true
 }
 // Small textured foot at the seam. All specks are keyed in world space
 // so pan, rotation, tile reuse and return visits reproduce the same edge.
 const earth=['#38232a','#1c1720','#654331','#745044','#a78462','#b69772','#dfc8a9']
 function paintDust(q,o){
  const g=rnd(o.seed),w=o.size
  q.translate(o.x,o.y)
  q.transform(1,o.lean,-o.lean,1,0,0)
  for(let i=0;i<5;i++){
   const k=g()*.45+.19,px=w*(g()-.5),py=9*(g()-.5)
   q.fillStyle=i%2?'#160f1d21':'#35212026'
   q.beginPath();q.ellipse(px,py,w*k,2+g()*6,0,0,7);q.fill()
  }
  for(let j=0;j<o.specks;j++){
   const x=Math.round((g()*2-1)*w),y=Math.round((g()*2-1)*(5+g()*15)),v=Math.ceil(1+g()**4*5)
   q.fillStyle='#1f161cb3';q.fillRect(x-1,y,v+1,2+v*.54)
   q.fillStyle=earth[Math.floor(g()**1.34*earth.length)];q.fillRect(x,y,v,1+v*.34)
  }
 }
 function paintGrass(q,o){
  const a=grass[o.k],scale=o.width/a.w
  const g=rnd(o.seed)
  q.save();q.transform(1,o.slope,-o.slope,1,0,0)
  const half=o.width*.65
  q.fillStyle='#22171ec7';q.beginPath();q.ellipse(0,0,half*.61,Math.max(2,o.width*.085),0,0,7);q.fill()
  q.strokeStyle='#25171fbb';q.lineWidth=1.6;q.beginPath()
  q.moveTo(-half,0)
  for(let x=-half+4;x<half;x+=4)q.lineTo(x,4*g()-2)
  q.stroke()
  for(let j=0;j<14;j++){
   const x=(g()*2-1)*half,y=(g()*2-1)*Math.min(7,o.width*.16)
   q.fillStyle=['#38241fde','#644d32cf','#211820b5','#9681509c'][j%4]
   q.fillRect(x,y,1+g()*2.7,1.7)
  }
  q.restore()
  if(o.flip)q.scale(-1,1)
  const args=[Math.round(a.dx*scale),Math.round(a.dy*scale),Math.round(o.width),Math.round(a.h*scale)]
  q.save();q.transform(1,0,.49,-.16,-2,0);q.globalAlpha=.35;q.drawImage(a.node,...args);q.restore()
  q.drawImage(a.node,...args)
  q.drawImage(a.node,...args)
 }
 function draw(q,l,t,bottomX,bottomY){
  const x1=l*4/3,y1=t*4/3,x2=bottomX*4/3,y2=bottomY*4/3
  const bins=[[],[]]
  for(let j=Math.floor((y1-325)/grid);j<=Math.floor((y2+325)/grid);j++){
   for(let i=Math.floor((x1-325)/grid);i<=Math.floor((x2+325)/grid);i++){
    const bucket=buckets.get(i+4096*j)
    if(!bucket)continue
    for(const o of bucket){
     const n=o.radius
     if(o.x+n<x1||o.x-n>x2||o.y+n<y1||o.y-n>y2)continue
     bins[o.kind==='dust'?0:1].push(o)
    }
   }
  }
  q.save();q.scale(.75,.75)
  for(const bin of bins)for(const o of bin){
   q.save()
   if(o.kind==='dust')paintDust(q,o)
   else{
    const [name,u,v,w,h,dx,dy]=propFrames[o.id].rect
    q.translate(o.x,o.y);q.rotate(o.turn);q.scale(o.flip?-o.scale:o.scale,o.scale)
    if(o.kind==='singles'){
     q.fillStyle='#24141a85';q.beginPath();q.ellipse(1,2,w*.46,h*.36,.18,0,7);q.fill()
    }
    q.globalAlpha=o.alpha;q.drawImage(images[name],u,v,w,h,dx,dy,w,h)
   }
   q.restore()
  }
  q.restore()
 }
 return {make,draw,grass,reports,insets,patches,paintGrass}
}
// Alternate inspection points. The existing map still owns the original
// eleven views and the guided tours. All coordinates are local to a site.
const edgeViews=[
 ['A','Tony’s · marciapiede',5,14,1.58],
 ['B','Plumbing · via laterale',0,19.27,-7.12],
 ['C','Retro di Big Sal’s',0,10.64,-15.08],
 ['D','Bakery · vicolo',1,6.65,-5.7],
 ['E','Ramos · ciglio strada',7,8.35,1.52],
 ['F','Willow · lungo la rete',4,4.4,1.11],
 ['G','Rosa’s · passaggio',5,10.77,-4.43],
 ['H','Sound Avenue · retro',6,10.5,-12.1],
 ['I','Cypress · angolo',2,14.18,1.76],
 ['J','Ramos · fianco est',7,21.03,-9.6],
 ['K','Scuola · retro',8,9.33,-15.12],
 ['L','Freight · seconda via',9,19.24,-7.52]
].map(([id,name,site,x,y])=>({id,name,site,start:[x,y]}))

// Retain the props that carry the composition at each landmark. A handful
// of oversized V2 piles move away from crossings or the centre of a lane.
// Small ground strips outside the courtyards are replaced by the curb runs.
function keepInV3(z,[id,x,y]){
 if(id[0]!=='C')return true
 if(!propFrames[id].flat)return !({
  '01':['C07','C11'],'01B':['C16','C18'],'02':['C16'],'04':['C04'],'05':['C18'],
  '06':['C16'],'07':['C17','C06'],'08':['C11'],'09':['C18']
 }[z.id]||[]).includes(id)
 switch(z.id){
  case '01B': return y< -8.45||x<1.6||x>8.35
  case '03': return y< -6.38||x<8.23||y>-.6||x>12.2
  case '04': return x<1.07||y> -1.02
  case '05': return x<1||y> -1.87||x>7.93
  case '08': return y< -4.7||x<2.8||y> -1.65||x>10.9
  case '09': return y< -6.37||x<6.57||x>12.2
  case '10': return y< -5||x<8.7
  default: return false
 }
}
// Heavy objects remain separate, with the original scale, foot, shadow
// and collision rules. Coordinates are local to the same ten sites.
// Sides of alleys have clear gaps for people. The curb runs still work
// on stretches that have no bulky props.
const streetPiles=[
 [0,'C11',-1.42,-3.47],[0,'C04',2.24,-15.46],[0,'P22',7.23,-15.57],
 [0,'C14',12.46,-15.55],[0,'P78',13.37,-15.48],[0,'C08',19.48,-10.93],
 [0,'C07',19.34,-4.51],[0,'P18',15.48,1.61],[0,'P22',16.12,1.55],
 [1,'C16',-1.43,-8.34],[1,'C06',2.04,-15.56],[1,'P13',3.24,-15.51],
 [1,'C11',12.48,-15.46],[1,'C14',19.34,-10.71],[1,'P78',6.42,-8.74],
 [1,'P22',6.5,-9.33],[1,'P16',4.49,-5.47],[1,'P02',.57,2.52],
 [2,'C17',-1.31,-8.52],[2,'C01',12.34,-15.52],[2,'P22',11.29,-15.39],
 [2,'C07',19.28,-7.55],[2,'C11',12.07,.42],[2,'P02',15.78,.41],
 [3,'C03',6.6,-15.41],[3,'C18',19.42,-10.3],[3,'C16',11.9,1.57],
 [3,'P22',12.62,1.56],[3,'P02',4.61,.53],
 [4,'C11',3.34,-15.6],[4,'P22',14.42,-15.49],[4,'C04',21.19,-8.65],
 [4,'P02',6.57,.46],[4,'C16',13.75,.48],
 [5,'C04',-1.4,-7.18],[5,'P22',-1.51,-7.98],[5,'C13',6.83,-7.77],
 [5,'P78',9.38,-8.09],[5,'C11',15.49,-15.41],[5,'P22',11.61,-2.49],
 [5,'P16',11.57,-7.22],[5,'C16',13.37,2.52],[5,'P22',18.46,-3.11],
 [6,'C06',15.98,-13.64],[6,'P22',11.72,-11.47],[6,'P78',11.14,-11.47],
 [6,'C07',19.34,-9.37],[6,'P16',19.52,-10.28],[6,'P02',3.31,.53],
 [7,'C18',4.32,1.63],[7,'P19',5.04,1.56],[7,'C11',11.06,1.57],
 [7,'C05',21.29,-6.62],[7,'P19',21.49,-7.45],[7,'C14',8.63,-15.51],
 [7,'P18',9.75,-15.46],[7,'C04',-1.35,-8.82],
 [8,'C04',-1.32,-5.31],[8,'C16',6.72,-15.55],[8,'C07',17.14,-15.36],
 [8,'P22',20.39,-5.32],[8,'P02',3.85,1.61],[8,'C11',13.42,1.54],
 [9,'C18',-1.43,-4.41],[9,'C14',6.68,-15.5],[9,'P17',11.39,-15.5],
 [9,'C13',18.93,-10.48],[9,'P78',19.47,-9.52],[9,'P18',19.61,-4.1],
 [9,'C08',3.02,1.63],[9,'P19',11.56,-.52]
]
