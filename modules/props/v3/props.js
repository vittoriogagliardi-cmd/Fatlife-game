// FAT LIFE · independent street dressing trial on the Play 08 camera.
// Artwork and collisions share one world-space instance. The graphics use
// HD pixels throughout, including the 16 px drop and the raised loading dock.
function createPropTrial({piazze,sites, lots, pieces, solids, wall, layer, coverage, W, H}) {
 const images={}
 for(const key of ['arredi','volumi','resti','suolo']){
  const im=images[key]=new Image()
  im.src='modules/props/v3/'+key+'.webp'
 }
 images.erbe=new Image()
 images.erbe.src='modules/props/v3/erbe.png'
 const margins=makeMargins({lots,sites,images,layer})
 const modes=['ORIGINALE','VISSUTO','ALTA','MOLTO ALTA','V3 · STRADE']
 const names=['Big Sal’s','Cortile di carico','Rivera Grocery','Cypress Court','Handball & Hoops','Willow Playground','Rosa’s Laundry','Sound Avenue','Ramos Auto','Public School','Freight Yard']
 const params=new URLSearchParams(location.search)
 const densityCodes=['off','v1','alta','v2','v3']
 const preset=densityCodes.indexOf(params.get('props'))
 let green=params.get('erbe')!=='0'
 const requested=[...propZones,...edgeViews].find(z=>z.id===params.get('zona')?.toUpperCase())
 const shadows=new Map(),shoots=new Map()
 const long=new Set(['P04','P111','P112','P08'])
 const fronts={
  '01B':['v0-0','v0-1','v0-2'],
  '04':['v2-0','v2-1'], '05':['v1-0','v1-1'],
  '06':['v0-0','v0-1','v0-3'], '07':['v7-0','v7-1'],
  '09':['v9-0','v9-1','v9-2'], '10':['v9-1','v9-2']
 }
 let baseline=0,mode=-1,objects=[],floor=[],bodies=[],lastFrame=[]
 // P36 has pale matte pixels between its rails. Clip the atlas at native
 // resolution once, retaining the original wheels, straps and loading lip.
 let truck=null
 function handTruck(){
  if(truck)return truck
  const [key,u,v,w,h]=propFrames.P36.rect
  truck=layer(w,h)
  const q=truck.getContext('2d')
  const outline=new Path2D(
   'M0 123 L14 115 Q6 92 27 81 L31 28 Q32 17 42 10 L55 1 Q61 0 59 6 L46 15 Q38 22 37 34 L58 41 Q59 23 71 18 L82 10 Q87 10 85 16 L72 24 Q65 28 64 41 L59 98 Q66 91 77 98 Q90 106 78 125 Q69 138 55 129 L37 142 L0 126Z '+
   'M37 39 L46 42 L43 69 L34 66Z M50 43 L58 46 L55 73 L47 70Z '+
   'M34 71 L43 75 L41 94 Q39 85 33 84Z M47 76 L54 78 L52 103 L45 100Z '+
   'M45 106 L52 108 L51 114 L38 110 L39 108 L44 109Z')
  q.clip(outline,'evenodd')
  q.drawImage(images[key],u,v,w,h,0,0,w,h)
  truck.addEventListener('contextrestored',()=>{truck=null})
  return truck
 }
 const frameAtlas=(q,rect,x,y)=>{
  const [key,u,v,w,h,l,t]=rect
  if(rect===propFrames.P36.rect){q.drawImage(handTruck(),x+l,y+t);return}
  q.drawImage(images[key],u,v,w,h,x+l,y+t,w,h)
 }
 // Boxes sit on their lower face. A second, displaced ellipse underneath
 // makes them look airborne. Apply the same rule to the V3 street piles.
 const unshaded=new Set(['P13','P14','P16','P20','P25','P26','P48','P56','P77','P78'])
 function addShadow(item){
  if(!unshaded.has(item.id))makePart(item,null,2,shadowFor(item.id))
 }
 function shadowFor(id){
  if(shadows.has(id))return shadows.get(id)
  const def=propFrames[id],[w,h]=def.size,[px,py]=def.pivot
  const spread=long.has(id)?17:Math.max(w*.65,7)
  const depth=long.has(id)?8:Math.max(4,Math.min(w*.25,h*.22,22))
  const l=Math.ceil(Math.max(spread+4,px+12)),t=Math.ceil(Math.max(depth+5,py*.20+15))
  const node=layer(Math.ceil(l+w+h*.41+10),t+Math.ceil(depth+14))
  const q=node.getContext('2d')
  q.translate(l,t)
  if(h>30&&id!=='P86'&&id!=='P36'){
   q.save();q.transform(.94,.05,-.39,-.19,0,0)
   frameAtlas(q,def.rect,0,0);q.restore()
   q.globalCompositeOperation='source-in';q.fillStyle='rgba(22,15,32,.235)'
   q.fillRect(-l,-t,node.width,node.height);q.globalCompositeOperation='source-over'
  }
  const contacts=id==='P36'?[[-22,-12,12,4,.46],[23,4,14,4,.51],[-13,6,25,8,.35]]:
    [[2,0,spread,depth,.51],[-1,1,spread*.67,depth*.6,.63]]
  for(const [x,y,a,b,alpha] of contacts){
   q.save();q.translate(x,y)
   q.rotate(['P09','P35','P53','P51','P17','P59','P40'].includes(id)?-.27:.03)
   q.scale(a,b)
   const ink=q.createRadialGradient(0,0,.03,0,0,1)
   ink.addColorStop(0,'rgba(24,13,26,'+alpha+')')
   ink.addColorStop(.59,'rgba(23,9,25,'+alpha*.55+')')
   ink.addColorStop(1,'rgba(18,9,25,0)')
   q.fillStyle=ink;q.fillRect(-1,-1,2,2);q.restore()
  }
  const shadow={node,offset:[-l,-t]}
  shadows.set(id,shadow)
  return shadow
 }
 function makePart(obj,rect,rank,shade=null){
  const [dx,dy]=shade?shade.offset:rect.slice(5)
  const [w,h]=shade?[shade.node.width,shade.node.height]:rect.slice(3,5)
  const x=obj.sx+dx,y=obj.sy+dy
  const occluders=obj.zone.cover.filter(o=>coverage(o,x*.75,y*.75,(x+w)*.75,(y+h)*.75,true))
  const part={obj,rank,shade,rect,x,y,w,h,dx,dy,occluders,mask:null}
  if(rank===3)bodies.push(part)
  else if(obj.tuft){
   const key=Math.floor(obj.sx/512)+4096*Math.floor(obj.sy/512)
   if(!shoots.has(key))shoots.set(key,[])
   shoots.get(key).push(part)
  }else floor.push(part)
 }
 function install(next){
  for(const part of lastFrame)release(part)
  lastFrame=[];objects=[];bodies=[];floor=[]
  shoots.clear()
  solids.length=baseline
  mode=next
  if(next<0)return
  for(const z of propZones){
   const site=sites[z.site],hide=new Set()
   const live=z.items.filter(item=>item[4]<=next&&(next!==3||keepInV3(z,item)))
   for(const [p,c] of z.replace)if(live.some(item=>item[0]===c))hide.add(p)
   for(const [id,lx,ly,lift,tier,solid] of live){
    if(hide.has(id))continue
    const def=propFrames[id],[w,d]=def.foot,x=site.x+lx,y=site.y+ly
    const item={id,x,y,sx:Math.round(128*(x-y)),sy:Math.round(64*(x+y))+lift,dock:lift<0,
                zone:z,solid,tier,depth:x+y+lift/64}
    objects.push(item)
    if(solid)wall(site,lx-w/2,ly-d/2,w,d)
    if(def.ground)makePart(item,def.ground,1)
    if(!tier&&!def.flat)addShadow(item)
    makePart(item,def.rect,def.flat?0:3)
   }
  }
  if(next===3){
   // Use actual neighbouring footprints for new volumes. In particular
   // do not mask the top of a bag in front of the building behind it.
   for(const [i,id,lx,ly] of streetPiles){
    const site=sites[i],x=site.x+lx,y=site.y+ly,def=propFrames[id],[w,d]=def.foot
    const lift=ly>2||ly< -16?16:0
    const item={id,x,y,sx:Math.round(128*(x-y)),sy:Math.round(64*(x+y))+lift,
     zone:{cover:pieces.filter(o=>{
       if(o.p===9)return false
       const f=fl08Bases[o.layer.tag]||o
       return o.X+f.w>x&&o.Y+f.d>y
     })},solid:1,tier:3,depth:x+y+lift/64,newPile:true}
    objects.push(item)
    wall(site,lx-w/2,ly-d/2,w,d)
    if(def.ground)makePart(item,def.ground,1)
    else addShadow(item)
    makePart(item,def.rect,3)
   }
   margins.make(objects.filter(o=>o.solid))
   if(green)for(const leaf of margins.patches){
    if(leaf.kind!=='weeds')continue
    const {x:sx,y:sy,wx:x,wy:y}=leaf
    const obj={id:'W'+leaf.k,x,y,sx,sy,tuft:leaf,solid:0,tier:0,depth:x+y,
     zone:{cover:pieces.filter(o=>{
       if(o.p===9)return false
       const f=fl08Bases[o.layer.tag]||o
       return o.X+f.w>x&&o.Y+f.d>y
     })}}
    const rad=Math.ceil(leaf.width*1.14)+4
    makePart(obj,['erbe',0,0,2*rad,2*rad+8,-rad,-Math.ceil(1.48*rad)],1)
   }
   if(green)for(const [zone,lx,ly,k,width] of margins.insets()){
    const z=propZones.find(z=>z.id===zone),site=sites[z.site]
    const x=site.x+lx,y=site.y+ly
    const a=margins.grass[k],scale=width/a.w
    const obj={id:'W'+k,x,y,sx:Math.round(128*(x-y)),sy:Math.round(64*(x+y)),zone:z,solid:0,tier:0,depth:x+y,blade:k}
    makePart(obj,['erbe',0,0,width,Math.round(a.h*scale),Math.round(a.dx*scale),Math.round(a.dy*scale)],0)
   }
  }
  floor.sort((a,b)=>a.rank-b.rank||a.obj.sy-b.obj.sy)
 }
 function init(){
  baseline=solids.length
  for(const z of propZones){
   const site=sites[z.site]
   z.cover=pieces.filter(o=>fronts[z.id]?.includes(o.layer.tag))
   z.ox=128*(site.x-site.y)-z.origin[0]
   z.oy=64*(site.x+site.y)-z.origin[1]
  }
  install(preset<0?3:preset-1)
 }
 function release(item){
  if(!item.mask)return
  item.mask.width=item.mask.height=1
  item.mask=null;item.stamp=null
 }
 // Each clipped sprite is cached in world coordinates. An intervening roof
 // subtracts only its actual opaque area, fading with the existing cutaway.
 function paint(g,part,tx,ty){
  const {x,y,w,h,obj,rect,shade,dx,dy,occluders}=part
  const draw=(q,l,t)=>{
   if(obj.tuft){
    q.save();q.translate(l-dx,t-dy)
    margins.paintGrass(q,obj.tuft);q.restore()
   }else if(obj.blade!==undefined)q.drawImage(margins.grass[obj.blade].node,l,t,w,h)
   else if(shade)q.drawImage(shade.node,l,t)
   else frameAtlas(q,rect,l-dx,t-dy)
  }
  const stencil=part.rank<2&&obj.tier>0&&!obj.newPile
  if(!obj.tuft&&!stencil&&!occluders.length){draw(g,x+tx,y+ty);return}
  let stamp='a'
  for(const o of occluders)stamp+='|'+(o.high?'h':'l')+Math.round(1000*(o.open||0))
  if(!part.mask||part.stamp!==stamp){
   const node=part.mask||(part.mask=layer(w,h)),q=node.getContext('2d')
   q.clearRect(0,0,w,h);q.save()
   if(stencil){
    const l=obj.zone.ox-x,t=obj.zone.oy-y
    q.translate(l,t);clipPropGround(q,obj.zone.id,obj.dock);q.translate(-l,-t)
   }
   draw(q,0,0);q.restore()
   if(occluders.length){
    q.save();q.globalCompositeOperation='destination-out'
    for(const o of occluders){
     if(o.open===1)continue
     q.globalAlpha=1-(o.open||0)
     q.drawImage(o.high||o.layer.low,(o.l+o.ox)*4/3-x,(o.t+o.oy)*4/3-y,o.layer.w*4/3,o.layer.h*4/3)
    }
    q.restore()
   }
   part.stamp=stamp
  }
  g.drawImage(part.mask,x+tx,y+ty)
 }
 function compose(g,M,actors,actor,front,drawFence,bounds){
  const tx=Math.round(M[4]),ty=Math.round(M[5]),shown=[]
  function visible(p){
   const a=p.x+tx,b=p.y+ty
   if(a>W+4||a+p.w< -4||b>H+4||b+p.h< -4)return false
   bounds(a+p.w/2,b,p.w/2,0,p.h)
   shown.push(p);return true
  }
  for(const p of floor)if(visible(p))paint(g,p,tx,ty)
  if(mode===3&&green){
   // Keep the leaves on the camera side of their own wall, but under
   // people and the other buildings. Cache only the visible silhouettes.
   for(let j=Math.floor((-ty-120)/512);j<=Math.floor((H-ty+120)/512);j++)
    for(let i=Math.floor((-tx-120)/512);i<=Math.floor((W-tx+120)/512);i++){
     const span=shoots.get(i+4096*j)
     if(span)for(const p of span)if(visible(p))paint(g,p,tx,ty)
    }
  }
  const list=actors.map(n=>({y:n.y,z:n.x+n.y,actor:n}))
  for(const p of bodies)if(visible(p))list.push({y:p.obj.y,z:p.obj.depth,part:p})
  if(piazze)piazze.insert(g,M,list,bounds,actors[0],green)
  else list.sort((a,b)=>a.z-b.z)
  const draw=r=>r.piazza?r.piazza():r.actor?actor(r.actor):paint(g,r.part,tx,ty)
  // Fence panels split the street into two planes independently of the hero.
  if(front.length){
   const line=front[0].Y
   for(const r of list)if(r.y<line)draw(r)
   for(const o of front)drawFence(o)
   for(const r of list)if(r.y>=line)draw(r)
  }else for(const r of list)draw(r)
  for(const old of lastFrame)if(old.mask&&!shown.includes(old))release(old)
  lastFrame=shown
 }
 return {images:Object.values(images),modes,names,zones:propZones,init,install,compose,requested,
  drawStreet(q,l,t,right,bottom){if(mode===3)margins.draw(q,l,t,right,bottom)},
  toggleGrass(){green=!green;install(3)},
  get green(){return green},get mode(){return mode},get count(){return objects.length},get obstacles(){return solids.length-baseline}}
}
// Pavement limits in local HD coordinates, anchored to their block.
// Continue the edges outside the reference framing as the camera moves.
const propPaving={
 '01':[[[-800,-800],[434,-800],[434,307],[1586,883],[2720,316],[2720,1900],[-800,1900]]],
 '01B':[[[-800,-800],[605,-800],[605,209],[1794,804],[1743,826],[1743,1063],[1390,887],[830,1167],[-800,352]]],
 '02':[[[-800,-800],[404,-800],[404,337],[1684,977],[2720,459],[2720,1900],[-800,1900]]],
 '03':[[[-800,1156],[767,373],[888,448],[1160,306],[1160,181],[1720,461],[1711,688],[1663,760],[1878,858],[2270,2370],[-800,2370]],[[400,386],[883,272],[887,519],[702,626],[882,729],[881,761],[643,871],[425,769],[425,721],[576,645],[578,591],[411,547]],[[1420,487],[1472,477],[1718,599],[1718,718],[1648,756],[1420,641]],[[1074,1059],[1124,971],[1600,1170],[1074,1170]]],
 '04':[[[-800,-800],[2720,-800],[2720,2300],[-800,2300]],[[1021,-500],[1255,-500],[1255,110],[1118,218],[1118,251],[1052,275],[1052,205],[1021,205]]],
 '05':[[[-800,-800],[1283,0],[2720,719],[2720,2300],[-800,2300]],[[450,0],[900,0],[900,282],[726,333],[902,406],[902,463],[678,563],[449,458],[449,403],[616,305],[450,269]],[[620,602],[680,506],[938,627],[936,751],[873,765],[620,659]],[[1380,479],[1609,218],[2170,503],[2170,850],[1669,594]]],
 '06':[[[-800,-800],[384,-800],[384,307],[1664,947],[2720,419],[2720,1900],[-800,1900]]],
 '07':[[[-800,-348],[2720,1412],[2720,2400],[-800,2400]]],
 '08':[[[-800,-800],[530,-800],[530,194],[2720,1287],[2720,2200],[-800,2200]]],
 '09':[[[-800,1007],[592,311],[590,400],[1181,720],[1396,607],[2720,1302],[2720,2000],[-800,2000]],[[225,642],[271,593],[492,704],[491,825],[438,859],[214,752]]],
 '10':[[[-800,-545],[284,-2],[1453,592],[1191,715],[883,559],[883,449],[837,441],[-800,-377]],[[-800,1613],[897,774],[897,704],[1086,798],[521,1080],[521,2120],[-800,2120]]]
}
function clipPropGround(q,id,dock){
 // The freight platform and the lane beneath the elevated tracks
 // are separate surfaces, with a different elevation for each.
 const paths=id==='10'?[propPaving[id][dock?0:1]]:propPaving[id]
 for(let j=0;j<paths.length;j++){
  q.beginPath()
  if(j>0)q.rect(-900,-900,3900,3600)
  paths[j].forEach(([x,y],k)=>k?q.lineTo(x,y):q.moveTo(x,y))
  q.closePath()
  q.clip('evenodd')
 }
}

// Play 08.4 · coordinates are relative to the owning block. Each stop has a
// separate writer landing point, a solid base, and independently sorted extras.
function createPiazzali({van,sites,solids,pieces,coverage,behind,layer,curb,section,W,H}){
 const atlas=[[0,0,96,194],[200,0,63,173],[400,0,89,184],[600,0,82,192],[0,210,104,196],[200,210,89,192],[400,210,77,185],[600,210,82,173],[0,420,99,191],[200,420,68,181],[400,420,91,189],[600,420,83,193],[0,630,99,78],[160,630,68,94],[320,630,37,58],[480,630,130,79],[640,630,122,63]]
 const sizes={"metro":[2.1,4.36,480,360],"ice":[4.25,1.79,480,560],"news":[2.08,1.28,480,430],"phone":[0.63,1.55,480,430],"van":[1.64,4.02,480,430],"piragua":[1.12,0.58,480,430],"hotdog":[1.33,0.68,480,430],"fruit":[2.16,0.93,480,430],"photo":[1.44,0.86,480,430],"cargo":[1.703125,4.0234375,480,512]}
 const stops=[
["metro","3 Av – 138 St",8,19.47,-2.15,19.05,1.34,[[10,19.94,0.97],[12,21.24,-4.49,0.86],[13,20.88,-4.08,0.72],[14,20.79,-3.69,0.67],[14,18.22,-1.04,0.74]]],
["ice","Gelati · Willow",4,20.89,-2.85,19.09,-0.5,[[3,21.21,-0.95],[15,18.13,-2.45,0.84],[13,18.27,-3.44,1.09],[14,18.38,-2.99],[14,18.13,-3.88,0.8],[14,23.24,-3.85,0.85]]],
["news","Edicola · Cypress Court",2,18.31,0.07,16.9,1.05,[[2,17.86,1.42],[12,19.58,-1.23,0.81],[13,17.03,-0.73,0.78],[14,16.91,-0.38,0.88],[14,19.59,-0.57,0.82]]],
["phone","Telefoni · Cypress Court",2,18.42,-11.2,19.47,-11.08,[]],
["van","Furgone · Ramos Auto",7,20.78,-3.25,19.48,-1.62,[[11,21.27,-0.55],[16,19.24,-4.18,1.15],[12,19.26,-5.49,1.06],[13,19.67,-4.94,1.35],[13,19.75,-2.9,0.85],[14,19.6,-2.44],[14,19.73,-3.5],[14,21.73,-1.45,0.88]]],
["piragua","Piragua · Handball",3,18.25,0.25,17.26,1.42,[[0,18.56,-0.72],[1,18.37,1.18],[15,19.38,-0.54,0.74],[13,19.49,-1.08,0.85],[14,19.54,-1.4],[14,17.38,-0.19,0.67]]],
["hotdog","Hot dog · Big Sal’s",0,18,-0.34,16.81,0.93,[[4,18.56,-1.39],[5,18.24,0.81],[12,19.54,-1.48,0.9],[13,19.59,-0.95],[14,19.48,-0.59,0.78],[14,17.02,-0.88,0.69]]],
["fruit","Frutta · Willow",4,20.38,-11.65,19.25,-10.03,[[6,22.13,-11.76],[7,20.77,-10.48],[15,18.65,-11.72,0.92],[13,18.67,-12.43,0.97],[14,18.6,-12.04,0.8],[14,21.6,-12.43,0.91]]],
["photo","Fototessera · Public School",8,17.85,-7.5,16.25,-5.65,[[8,17.31,-6.03],[9,18.23,-5.88],[12,18.05,-8.7,0.78],[14,17.02,-7.23],[13,17,-6.66,0.72],[14,17.04,-6.43,0.61]]],
["cargo","Container · Freight Yard",9,21.14,-9.1,20.56,-6.29,[[16,21.25,-6.35,1.15],[13,20.51,-6.85,1.27],[14,20.24,-7.36,0.94],[14,20.34,-7.69,0.91],[14,21.86,-6.95],[12,20.7,-11.78],[13,21.64,-11.71,1.04],[14,21.37,-11.42,0.97]]],
["phone","Telefoni · Plumbing Supply",0,18.42,-12.6,19.47,-12.48,[]],
["phone","Telefoni · Ramos Auto",7,18.42,-10.65,19.47,-10.53,[]]
]
 const views=stops.map(([,name,site,,,x,y],i)=>({id:'Q'+String(i+1).padStart(2,'0'),site,name,start:[x,y]}))
 const images={},rows=[]
 for(const key of [...Object.keys(sizes),'extras']){
   const im=images[key]=new Image()
   im.src='play084/'+key+'.webp'
 }
 // Rotate the double stand to face +X. Cache the same cutout for rendering and occlusion.
 let sidePhone
 function phoneArt(){
   if(sidePhone)return sidePhone
   const c=layer(960,800),q=c.getContext('2d')
   q.translate(960,0);q.scale(-1,1)
   q.drawImage(images.phone,0,0)
   // Keep the metal plinths, discard the baked soft shadow below each stand.
   const pixels=q.getImageData(370,372,222,140),d=pixels.data
   for(let j=3;j<d.length;j+=4)d[j]=Math.max(0,Math.min(255,(d[j]-219)*8))
   q.putImageData(pixels,370,372)
   // Counter-reflect the two enamel labels in the plane of the face.
   for(const [x,y] of [[395,191],[494,245]]){
     q.save()
     q.translate(x,y);q.transform(1,.31,0,1,0,0)
     q.fillStyle='#242338';q.fillRect(0,0,51,17)
     q.translate(51,0);q.scale(-1,1)
     q.fillStyle='#e3c9b2';q.font='bold 14px Helvetica,Arial,sans-serif'
     q.textAlign='center';q.fillText('Phone',25.5,13,48)
     q.restore()
   }
   sidePhone=c
   return c
 }
 function init(){
   rows.length=0
   for(const [key,,i,cx,cy,,,details] of [...stops,[null,null,1,0,0,0,0,[[12,-1.19,-5,0.85],[13,-0.78,-5.27,0.72],[14,-1.3,-4.62,0.76],[14,0.89,-5.02,0.92]]]]){
     const site=sites[i], [a,b,u,v]=sizes[key]||[]
     function place(id,l,t,k=1){
       const x=site.x+l,y=site.y+t,base=id<0,grass=id===13||id===14
       const sx=Math.round(128*(x-y)),sy=Math.round(64*(x+y)+curb(x,y)*4/3)
       const pad=base?.255:id<12?.36:.35*k,A=base?a/2:0,B=base?b/2:0
       if(!grass)solids.push([x-A-pad,y-B-pad,x+A+pad,y+B+pad])
       const rect=base?[0,0,960,key==='metro'?640:800]:atlas[id]
       const w=Math.round(rect[2]*k),h=Math.round(rect[3]*k)
       const X=sx-(base?u:Math.round(w/2)),Y=sy-(base?v:h-Math.round(id<12?8:h*.2))
       const cover=pieces.filter(o=>o.p!==9&&behind(o,x,y)&&coverage(o,X*.75,Y*.75,(X+w)*.75,(Y+h)*.75,true))
       rows.push({id,key,x,y,z:x+y,base,A,B,rect,w,h,X,Y,sx,sy,grass,cover})
     }
     if(key)place(-1,cx,cy)
     for(const detail of details)place(...detail)
   }
 }
 const shadow=layer(152,64)
 {
   const q=shadow.getContext('2d')
   q.scale(76,32)
   const ink=q.createRadialGradient(1,1,0,1,1,1)
   ink.addColorStop(0,'rgba(21,9,24,.87)');ink.addColorStop(.52,'rgba(21,9,24,.45)');ink.addColorStop(1,'rgba(21,9,24,0)')
   q.fillStyle=ink;q.fillRect(0,0,2,2)
 }
 const scratch=layer(960,800),ctx=scratch.getContext('2d')
 function rear(p,n){return n.x<p.x+p.A&&n.y<p.y+p.B}
 function insert(g,M,list,bounds,hero,green){
   const tx=Math.round(M[4]),ty=Math.round(M[5]),large=[]
   const hx=Math.round(128*(hero.x-hero.y)),hy=Math.round(64*(hero.x+hero.y)+curb(hero.x,hero.y)*4/3)
   for(const p of rows){
     const {x,y,z,base,id,key,rect,w,h,X,Y,sx,sy,cover}=p
     const l=X+tx,t=Y+ty
     if(l>W+80||t>H+40||l+w< -80||t+h< -40||p.grass&&!green)continue
     bounds(l+w/2,t,w/2+80,40,h+40)
     function paint(){
       const now=performance.now()
       let target=0
       if(base&&rear(p,hero)&&Math.abs(sx-hx)<(p.A+p.B)*128+65&&hy>Y&&hy<Y+h){
         // Check actual sprite alpha under the writer, including railings.
         // Sample a 1:8 occupancy mask built once from the decoded image.
         if(!p.alpha){
           const probe=layer(w/8,h/8),ink=probe.getContext('2d')
           ink.drawImage(key==="phone"?phoneArt():images[key],0,0,w/8,h/8)
           p.alpha=ink.getImageData(0,0,w/8,h/8).data
         }
         const margin=p.goal?61:47
         for(let j=Math.max(0,Math.floor((hy-Y-191)/8));!target&&j<Math.min(h/8,(hy-Y+14)/8);j++)
           for(let i=Math.max(0,Math.floor((hx-X-margin)/8));i<Math.min(w/8,(hx-X+margin)/8);i++)
             if(p.alpha[(j*w/8+i)*4+3]>153){target=1;break}
       }
       if(base){
         const dt=now-(p.last??-Infinity)
         p.last=now;p.goal=target
         p.open=dt>475?target:target?Math.min(1,p.open+dt/290):Math.max(0,p.open-dt/330)
       }
       const cut=base&&p.open>0
       const clip=cover.length||cut
       const q=clip?ctx:g,dx=clip?0:l,dy=clip?0:t
       if(clip)q.clearRect(0,0,w,h)
       if(!base){
         const r=id<12?49:w*.64
         g.drawImage(shadow,sx+tx-r,sy+ty-r*.37,r*2,r*.74)
       }
       const person=!base&&id<12&&Math.abs(sx-hx)<72&&sy>hy&&sy-hy<176
       if(person){q.save();q.globalAlpha=.38}
       q.drawImage(base&&key==='phone'?phoneArt():images[base?key:'extras'],...rect,dx,dy,w,h)
       if(person)q.restore()
       // Composite before the existing occlusion and walk-behind masks.
       if(base&&key==='van'&&van)van.draw(q,dx,dy,images.van,layer)
       if(!clip)return
       q.save();q.globalCompositeOperation='destination-out'
       for(const o of cover){
         q.globalAlpha=1-(o.open||0)
         q.drawImage(o.high||o.layer.low,(o.l+o.ox)*4/3-X,(o.t+o.oy)*4/3-Y,o.layer.w*4/3,o.layer.h*4/3)
       }
       if(cut){
         // Retain a dark sill at the real footprint. Fade the upper volume
         // and clear its remaining pixels where the player would be hidden.
         const [mask,mw,mh,dy]=section()
         q.globalAlpha=p.open*.84
         q.fillStyle='#000'
         q.fillRect(0,0,w,h)
         q.globalAlpha=p.open
         q.drawImage(mask,Math.round(hx-X-mw/2),Math.round(hy-Y-dy-mh/2),mw,mh)
         q.globalCompositeOperation='destination-over'
         q.globalAlpha=p.open*.75
         const a=p.A*128,b=p.B*128,u=sx-X,v=sy-Y
         q.beginPath()
         for(const [x,y] of [[-a,-b],[a,-b],[a,b],[-a,b]])q.lineTo(u+x-y,v+(x+y)/2)
         q.closePath()
         q.fillStyle='#211c28';q.fill();q.lineWidth=4;q.strokeStyle='#665249';q.stroke()
       }
       q.restore()
       g.drawImage(scratch,0,0,w,h,l,t,w,h)
     }
     ;(base?large:list).push({x,y,z,spot:p,piazza:paint})
   }
   list.sort((a,b)=>a.z-b.z)
   // Resolve long footprints against the near edges rather than one point.
   for(const item of large){
     const p=item.spot
     let index=list.findIndex(r=>r.z>item.z)
     if(index<0)index=list.length
     let lo=0,hi=list.length
     for(let i=0;i<list.length;i++){
       const r=list[i],n=r.actor||r.spot||r.part.obj
       if(Math.abs(128*(n.x-n.y)-p.sx)>(p.A+p.B)*128+48)continue
       if(rear(p,n))lo=Math.max(lo,i+1)
       else hi=Math.min(hi,i)
     }
     index=Math.min(hi,Math.max(index,lo))
     const heroIndex=list.findIndex(r=>r.actor===hero)
     if(heroIndex>=0)index=rear(p,hero)?Math.max(index,heroIndex+1):Math.min(index,heroIndex)
     list.splice(index,0,item)
   }
 }
 function vanTarget(x,y){
   const p=rows.find(p=>p.base&&p.key==='van')
   if(p&&!(p.open>.5)&&van)return van.target(x-p.X,y-p.Y)
 }
 return {views,init,insert,vanTarget,images:Object.values(images)}
}
