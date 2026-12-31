// Shared wardrobe ids: hat, shirt, outer layer, trousers, shoes, inventory skin.
const flCloset=(()=>{
 const rows=[
 ['Cappelli',2,'Cap rosso|Cap navy|Bucket|Coppola|Bandana|Navy|Bordeaux|Oliva|Nero|Ricci|Fade|Twist|Bucket blu'],
 ['Maglie',3,'T-shirt|Felpa|Ocra|Azzurro|Nera|Raglan|Quadri|Rete|Camicia'],
 ['Giacche',5,'Denim|Varsity|M-65|Arancio|Rivet|Parka|Vector|Relic|Switch|Flanella|Track|Gilet|Satin|Canvas|Bosco|Blu|Senza'],
 ['Pantaloni',4,'Jeans|Nero|Used|Classico|Cargo|Nylon|Track|Indaco|Khaki|Shorts|Slavato|Tabacco'],
 ['Scarpe',4,'Basse|Boots|Alte|Anfibi|Bianche|Rosse|Tela|Basket|Strisce|Blu'],
 ['Borse',5,'Sport|Workwear|Military']
 ]
 const groups=rows.map(([name,price,s])=>({name,price,items:s.split('|')}))
 const names='Originale Rivet Tank Vector Relic Switch Flannel Track Denim Satin Raglan Canvas Yard Uptown Court Home Night Trucker Varsity M-65'.split(' ')
 const looks=[
 [0,0,3,0,0],[9,4,4,1,1],[8,2,5,2,4],[10,4,6,3,2],[11,7,7,4,3],[12,0,8,5,2],
 [1,0,9,10,8],[1,0,10,6,4],[2,1,11,7,5],[3,0,12,8,6],[4,5,16,9,7],[5,6,13,10,8],
 [4,8,11,8,5],[2,0,10,10,8],[1,1,12,9,7],[3,5,16,6,6],[5,1,9,7,8],
 [5,1,0,7,8],[5,1,1,7,8],[5,1,2,7,8]
 ].map(a=>a.concat(0))
 const valid=(j,i)=>Number.isInteger(i)&&i>=0&&i<groups[j].items.length
 const initial=()=>({wear:looks[0].slice(),owned:looks[0].map((n,j)=>j===2?[n,16]:[n])})
 const state=initial()
 let trial,category=2,page=0
 function restore(v,bag){
  const fresh=initial()
  state.owned=fresh.owned.map((a,j)=>[...new Set(a.concat(Array.isArray(v?.owned?.[j])?v.owned[j].filter(i=>valid(j,i)):[]))])
  state.wear=fresh.wear.map((n,j)=>state.owned[j].includes(v?.wear?.[j])?v.wear[j]:n)
  state.owned[5]=bag.owned.slice();state.wear[5]=bag.active
  reset()
 }
 function index(a){return looks.findIndex(q=>q.every((n,j)=>j===5||a[j]===n))}
 function reset(){trial=state.wear.slice()}
 function count(j){return j===6?names.length:groups[j].items.length}
 function selected(){return category===6?index(trial):trial[category]}
 function show(j){category=(j+7)%7;page=Math.max(0,Math.floor(selected()/3))}
 function move(n){const k=Math.ceil(count(category)/3);page=(page+n+k)%k}
 function candidate(j,i){
  const a=trial.slice()
  if(j===6)return [...looks[i].slice(0,5),a[5]]
  a[j]=i
  // The track tops zip to the neck. Selecting an inner shirt opens the outfit.
  if(j===1&&[8,10].includes(a[2]))a[2]=16
  if(j===2&&[8,10].includes(i))a[1]=0
  return a
 }
 function choose(i){if(Number.isInteger(i)&&i>=0&&i<count(category))trial=candidate(category,i)}
 function price(a){return a.reduce((s,n,j)=>s+(state.owned[j].includes(n)?0:groups[j].price),0)}
 function checkout(wallet,bag){
  const cost=price(trial)
  if(cost>wallet.cash)return false
  wallet.cash-=cost
  trial.forEach((v,j)=>{if(!state.owned[j].includes(v))state.owned[j].push(v)})
  state.wear=trial.slice();bag.owned=state.owned[5].slice();bag.active=trial[5]
  return true
 }
 reset()
 return {groups,looks,names,state,restore,reset,show,move,choose,candidate,count,index,selected,price,checkout,
  get category(){return category},get page(){return page},get trial(){return trial}}
})()
