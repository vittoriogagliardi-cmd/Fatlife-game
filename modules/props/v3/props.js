// FAT LIFE · independent street dressing trial on the Play 08 camera.
// Artwork and collisions share one world-space instance. The graphics use
// HD pixels throughout, including the 16 px drop and the raised loading dock.
function createPropTrial({sites, lots, pieces, solids, wall, layer, coverage, W, H}) {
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
  list.sort((a,b)=>a.z-b.z)
  const draw=r=>r.actor?actor(r.actor):paint(g,r.part,tx,ty)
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
