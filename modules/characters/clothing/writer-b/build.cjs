// Run after node build.mjs. Only dist changes, never the shared sources.
const fs=require('node:fs'),path=require('node:path')
const source=p=>fs.readFileSync(path.join(__dirname,p),'utf8')
function edit(s,from,to){
 const start=s.indexOf(from)
 if(start<0||start!==s.lastIndexOf(from))throw Error('Recheck upstream code: '+from)
 return s.slice(0,start)+to+s.slice(start+from.length)
}
function cut(s,left,right,to){
 const i=s.indexOf(left),j=s.indexOf(right,i+left.length)
 if(i<0||j<0)throw Error('Missing range '+left)
 return edit(s,s.slice(i,j),to)
}
const url='modules/characters/clothing/writer-b/'
function shopSource(){
 let shop=source('../shop.js')
 shop=cut(shop,' const original=', ' const ink=',` const model=flCloset,root='modules/characters/clothing/'
 const sheet=load(root+'writer-b/poses.webp'),room=load(root+'room.webp')
 const ready=Promise.all([sheet.decode(),room.decode()])
 const motion=createMotion(sheet)
`)
 shop=edit(shop,'if(++at<40)','if(++at<32)')
 shop=edit(shop,'images[6]','room')
 shop=cut(shop,' const clips=', ' function paint()',` // Crops in source sprite coordinates. Clothing B and street use the same pixels.
 const clips=[[55,15,62,54],[75,56,35,67],[41,48,85,83],[55,121,73,78],[47,192,83,34],[23,114,70,72],[21,13,111,214]]
 function showPose(a,d,f){
  g.imageSmoothingEnabled=false
  g.drawImage(motion.pose(a,d,f),145,29,336,464)
  g.imageSmoothingEnabled=true
 }
`)
 shop=cut(shop,'   const elapsed=time-since','   hit(155',`   const cycle=(time-since)*(8/3)*3.4
   const d=(1+Math.floor(cycle/12))%8
   showPose(a,d,motion.phase({walking:true,cycle}))
`)
 shop=edit(shop,'g.drawImage(tailor.model(a),205,66,200,395)','showPose(a,1,0)')
 shop=edit(shop,'g.drawImage(tailor.model(b),u,v,w,h,','g.drawImage(motion.pose(b,1,0),u*7/8,v*7/8,w*7/8,h*7/8,')
 shop=edit(shop,'pick(315,152,37,106,1)','pick(312,152,37,106,1)')
 return shop
}
function integrate(html){
 for(const file of ['shop','motion']){
  html=edit(html,'clothing/'+file+'.js?v=086','clothing/writer-b/'+file+'.js?v=B1')
 }
 html=edit(html,'let speed=keys.Shift?4.1:2.7,manual','const maxSpeed=8/3;let speed=maxSpeed,manual')
 html=edit(html,'speed=2.55+1.45*blend','speed=2.55+(maxSpeed-2.55)*blend')
 html=edit(html,'speed=3.08','speed=maxSpeed')
 html=edit(html,'const density=portable?.75:1','const density=1')
 html=edit(html,'bounds(hx,hy,28*k,59*k,9*k)','bounds(hx,hy,88,215,36)')
 html=cut(html,'function writer(g){',' let pavement,road,curbstone',`function writer(g){
 const [x,y]=screen(h.x,h.y)
 shadow(g,x,y,scale()*3*actorScale)
 g.save();g.translate(x,y)
 try{clothing.draw(g,h)}finally{g.restore()}
}
`)
 return html
}
function build(){
 const root=path.resolve(__dirname,'../../../..'),dir=path.join(root,'dist'),out=path.join(dir,url)
 const page=fs.readFileSync(path.join(root,'play08.html'),'utf8').replace(/\r\n/g,'\n')
 const index=path.join(dir,'index.html'),original=fs.readFileSync(index,'utf8').replace(/\r\n/g,'\n')
 const html=integrate(page),shop=shopSource(),motion=source('motion.js')
 if(original!==page&&original!==html)throw Error('Build from a clean Play 08 dist')
 new Function(shop);new Function(motion)
 for(const [,body] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(body)
 fs.mkdirSync(out,{recursive:true})
 fs.copyFileSync(path.join(__dirname,'../../writer-e/02/poses.webp'),path.join(out,'poses.webp'))
 fs.writeFileSync(path.join(out,'shop.js'),shop)
 fs.writeFileSync(path.join(out,'motion.js'),motion)
 fs.writeFileSync(index,html)
 console.log('Writer B · 32 poses · 8/3 max · dist/index.html')
}
if(require.main===module)build()
module.exports={shopSource,integrate}
