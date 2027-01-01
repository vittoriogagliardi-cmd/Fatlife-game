// From the repository root, after node build.mjs:
// node --expose-gc modules/characters/clothing/check.cjs --routes
(()=>{
 const scene=scene04
 const {sites,solids,clear,trials08,piazze,try08,reverse08,review}=scene
 const targets=[],spots=[],issues=[]
 assert.equal(scene.stops.length,10)
 assert.equal(trials08.length,8)
 const views=[...edgeViews,...propZones,...residentViews,...piazze.views]
 function world(i,[x,y]){return [sites[i].x+x,sites[i].y+y]}
 for (const z of views)targets.push([z.id,world(z.site,z.start)])
 assert.equal(views.length,45)
 assert.equal(piazze.views[8].site,8)
 assert.equal(piazze.views[8].name,'Fototessera · Public School')
 for(const [key,name,i,x,y] of trials08)targets.push(['tour:'+key,world(i,[x,y])])
 scene.stops.forEach((v,i)=>targets.push(['site:'+i,v]))
 targets.push(['shop',[4.5,.51]],['clothing',[19.45,-21]])
 spots.push(['brick',[7.85,.87],salSpot01],['rivera',[-16.2,1.56],riveraSpot02],['paint',[4.55,-9.6],null])
 for(const [prefix,s] of Object.entries({nino:ninoSpot03,tony:tony07,hoops:handball09,van:van19})){
  s.stops.forEach((v,i)=>spots.push([prefix+i,v,s]))
 }
 for(const [prefix,s] of Object.entries({yard:freight04,ramos:ramos05,school:school06,rosa:rosa08,cypress:cypress10,bakery:bakery11,keys:keys12,plumbing:plumbing13,loading:loading14,boiler:boiler15,willow:willow16,leon:leon17,sound:sound18})){
  for(const t of s.surfaces)t.stops.forEach((v,i)=>spots.push([prefix+t.id+(['yard','ramos','school','rosa'].includes(prefix)?i:''),v,t]))
 }
 assert.equal(spots.length,65)
 assert.equal(new Set(spots.map(s=>s[2])).size,49)
 console.log('targets',targets.length,'paint entrances',spots.length,'canvases',new Set(spots.map(s=>s[2])).size,'solids',solids.length)
 targets.push(...spots)
 let routes=0,segments=0
 const isNear=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])<.00001
 for(let sector=0;sector<10;sector++){
  scene.jump(sector)
  for(const [id,dest] of targets){
   const start=[scene.h.x,scene.h.y]
   scene.route(...dest)
   const {path}=scene.state
   if(!isNear(path.at(-1)||start,dest)||!scene.valid(...dest)){issues.push(['route',sector,id,start,dest,path.at(-1)]);continue}
   let last=start
   for(const p of path){if(!clear(last,p))issues.push(['obstacle',sector,id,p]);last=p;segments++}
   routes++
  }
 }
 console.log('routes',routes,'segments',segments,'issues',issues.length,issues.slice(0,8))
 let npc=0
 for(const n of scene.people.filter(n=>n.way.length>1)){
   for(let j=1;j<n.way.length;j++)if(!clear(n.way[j-1],n.way[j]))issues.push(['npc',n.id,n.way[j-1],n.way[j]])
   npc++
 }
 for(const t of trials08){
  try08(t)
  const expected=scene.state.path.at(-1)
  if(!expected)throw Error('tour '+t[0])
  for(let n=0;n<2000&&scene.state.path.length;n++)scene.move(.08)
  if(!isNear([scene.h.x,scene.h.y],expected))issues.push(['tour',t[0]])
  reverse08()
  const back=scene.state.path.at(-1)
  for(let n=0;n<2000&&scene.state.path.length;n++)scene.move(.08)
  if(!back||!isNear([scene.h.x,scene.h.y],back))issues.push(['return',t[0]])
 }
 for(const [job,coord,surface] of spots){
  scene.jump(0);scene.action(job)
  if(!isNear(scene.state.path.at(-1)||[0,0],coord)){issues.push(['task',job,coord]);continue}
  for(let n=0;n<2200&&mode==='pilot'&&(scene.state.path.length||ramos05.pose);n++)scene.move(.08)
  if(mode!=='paint'||(surface?brick!==surface:!shutter))issues.push(['editor',job,mode])
  if(mode==='paint')finish('done')
  if(ramos05.pose)for(let k=0;k<200&&ramos05.pose;k++)scene.move(.08)
  releaseMemory()
 }
 console.log('tours',trials08.length,'mobile NPC',npc,'editor launches',spots.length,'issues',issues.length,issues.slice(-12))
 assert.equal(npc,11)
 assert.equal(routes,1300)
 assert.equal(review.zoom,2)
 assert.equal(issues.length,0)
})()
