// Play 08.5 · inventory skins. All coordinates in logical HUD pixels.
const flBags=(()=>{
 const art=__SKINS__.map(src=>{let i=new Image();i.src=src;return i})
 const names=['Sport','Workwear','Military'], prices=[0,5,5]
 const state={owned:[0],active:0}
 function restore(v){
  state.owned=[0,1,2].filter(i=>!i||v?.owned?.includes?.(i))
  state.active=state.owned.includes(v?.active)?v.active:0
  if(Number.isFinite(v?.cash)&&v.cash>=0)data.cash=v.cash
 }
 function choose(i){
  if(!names[i])return
  if(!state.owned.includes(i)){
   if(data.cash<prices[i])return
   data.cash-=prices[i];state.owned.push(i)
  }
  state.active=i;remember85()
 }
 function shop(){
  box(0,0,960,540,'#100e19aa');box(140,126,680,284,'#191924')
  txt('CLOTHING    /    BORSE',166,158,20,'#fff4dd','left')
  txt('$'+data.cash,704,158,20,'#ffb25c')
  cross02(784,158,'#fff4dd')
  names.forEach((name,i)=>{
   const x=158+i*218,active=i===state.active,owned=state.owned.includes(i)
   const color=active?'#ffb25c':'#f6eadb'
   box(x,192,208,198,active?'#39303a':'#242434')
   g.drawImage(art[i],x+13,198,182,119)
   txt(name,x+104,331,18,color)
   txt(active?'IN USO':owned?'USA':data.cash>=prices[i]?'ACQUISTA  $'+prices[i]:'SERVONO  $'+prices[i],x+104,364,15,color)
   touch(x,192,208,198,()=>choose(i))
  })
  touch(0,0,960,540,()=>{shop85=false})
 }
 const rows=[[59,84],[66,90],[54,77]]
 function paint(x,y,w,h){
  const i=state.active
  if(!pouch.open){g.drawImage(art[i],x,y,w,h);return}
  g.drawImage(art[i+3],x,y,w,h)
  const [a,b]=rows[i], ox=[54,56,55][i]
  for(let n=0;n<6;n++){
   const cx=x+ox+22*(n%3),cy=y+(n<3?a:b)-12
   g.fillStyle='#160f17';g.beginPath();g.arc(cx,cy,11,0,7);g.fill()
   if(data.slots.includes(n)&&!(data.tool==='spray'&&data.hue===n))g.drawImage(render(n,n,true),cx-10,cy-10,20,20)
  }
  if(data.tool==='marker')box(x+113+data.nib*7.5,y+a-19,7.5,50,'#17121a')
  if(radio.open)box(x+172,y+a-19,51,60,'#16121a')
 }
 function hit(a,b){
  const [top,bottom]=rows[state.active]
  if(a>=42&&a<109&&b>=top-26&&b<bottom+1)
   return [52+31*Math.floor((a-42)/22.34),b<top+1?45:77]
  if(a>=109&&a<136&&b>=top-22&&b<bottom+1)return [137+13*Math.floor((a-109)/9),55]
  if(a>=136&&a<172&&b>=top-22&&b<bottom+1)return [48,111]
  if(a>=75&&a<175&&b>=bottom+1&&b<bottom+24)return [105,112]
  return [0,0]
 }
 return {state,restore,shop,paint,hit,ready:Promise.all(art.map(i=>i.decode()))}
})()
