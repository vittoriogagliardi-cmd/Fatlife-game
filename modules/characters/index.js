(()=>{
const data=`
Big Sal|Hardware|Controlla la vetrina|56|b34439|plaid
Denise|Hardware|Pattuglia a piedi|54|304669|police
Rico|Dischi|Porta il boombox|53|328863|radio
Marta|Grocery|Torna con la spesa|51|955d98|bag
Leon|Basket|Palleggia|59|edaa36|ball
Eddie|Corte|Riposa sui gradini|50|926044|flat
Luis|Officina|Pulisce le mani|55|377074|work
Keisha|Dischi|Aspetta gli amici|54|517bbc|curl
Joey|Playground|Spinge la BMX|43|e7ad42|cap
Nico|Magazzini|Sistema la tracolla|54|784f98|hood
Gloria|Lavanderia|Porta il bucato|52|cc785a|bag
Frank|Hardware|Legge il quotidiano|57|847b67|flat
Rosa|Grocery|Cerca le chiavi|50|8e344b|curl
Walt|Magazzini|Va al turno|58|607349|cap
Inez|Scuola|Aspetta al cancello|53|cf9074|long
Cal|Dischi|Sfoglia un disco|55|43536d|curl
Dora|Corte|Passeggia lentamente|49|829296|long
Andy|Grocery|Porta il pranzo|53|c8964e|bag
Jean|Lavanderia|Attraversa la strada|57|438f92|long
Alma|Corte|Annaffia i vasi|51|b2657a|curl
Hector|Hardware|Si appoggia al muro|58|396b89|cap
Ruth|Lavanderia|Piega una camicia|52|ad945b|long
Ben|Playground|Gioca a dama|50|795453|flat
Milly|Scuola|Parla con i vicini|55|9b739f|curl
Nell|Playground|Osserva le altalene|52|c4743e|long
Flash|Dischi|Prova un passo|54|b74b50|cap
Dre|Basket|Tiene il ritmo|56|335690|radio
Lola|Dischi|Scambia cassette|51|be537c|curl
Skip|Playground|Porta lo skate|49|679345|hood
June|Magazzini|Disegna sul taccuino|53|466381|long
Ray|Dischi|Ascolta il Walkman|55|a27343|hood
Rivera|Grocery|Ordina le cassette|55|539175|plaid
Flo|Lavanderia|Conta gli spiccioli|53|7f9dc2|curl
Otis|Dischi|Espone gli LP|58|8d475f|flat
Pepe|Scuola|Vende frutta|54|c7884b|cap
Ana|Hardware|Spazza la soglia|51|578588|work
Vic|Magazzini|Sposta pacchi|59|866745|bag
Edna|Corte|Distribuisce la posta|54|6387a7|cap
Tom|Officina|Scarica pneumatici|56|556a87|work
Sam|Hardware|Raccoglie i rifiuti|57|63835b|work
Dee|Basket|Aspetta il passaggio|57|b74c3c|ball
Kim|Playground|Salta la corda|41|cb758a|long
Max|Scuola|Rimbalza la palla|45|419080|ball
Brooks|Corte|Giro di pattuglia|58|2e4262|police
Kelly|Dischi|Parla alla radio|55|36496e|police
Ortiz|Magazzini|Ispeziona il cancello|56|293e59|police
Lee|Officina|Osserva in borghese|54|887868|flat
Sol|Dischi|Suona la tromba|56|895644|flat
Mae|Playground|Organizza gli scacchi|50|945470|curl
Lou|Grocery|Raccoglie lattine|55|737548|bag
`.trim().split('\n').map((s,i)=>{let [name,block,action,h,color,type]=s.split('|');return {id:i+1,name,block,action,h:+h,color:'#'+color,type}})
const names=['S','SO','O','NO','N','NE','E','SE'], ink='#211c30'
function sprite(n,d,f){
let a=document.createElement('canvas');a.width=40;a.height=64
let c=a.getContext('2d'),{id:i,h,color:t,type:k}=n,x=[0,-1,-1,-1,0,1,1,1][d],y=[1,1,0,-1,-1,-1,0,1][d],skin=['#c37c4a','#efae74','#81432f','#d69257','#b36742','#864631'][i%6],pants=k=='police'||k=='work'?t:k=='ball'?'#d5882d':['#3b465b','#52668a','#4d5940','#594456'][i%4],w=(i==1?9:h<47?6:7+i%2)-(!y?2:0),p=[0,1,0,-1,0][f],top=62-h+Math.abs(p),hip=62-Math.round(h*.46),s=top+10
function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(20+Math.round(x),Math.round(y),w,h)}
function box(x,y,w,h,col){r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,col);r(x+1,y+1,1,h-2,'#ffffff33');r(x+w-2,y+2,1,h-3,'#15132655')}
function limb(x,y,u,v,col,size){for(let j=y;j<=v;j++)r(x+(u-x)*(j-y)/(v-y)-Math.floor(size/2),j,size,1,col)}
for(let l of [-1,1]){
let u=l*(y?3:1),v=u+l*p*x*5,b=59+2*l*p*y-Math.abs(p*y)-(f==2&&l==1||f==4&&l==-1?3:0)
limb(u,hip-2,v,b,ink,7);limb(u,hip,v,b-1,pants,5);limb(u-1,hip,v-1,b-2,'#ffffff22',1);box(v-4+x*2,b-1,8,4,k=='police'?ink:'#d9c6a9')}
box(-w,s,2*w,hip-s+3,t);r(-w+1,hip,2*w-2,2,ink)
if(k=='plaid'){for(let j=s+3;j<hip;j+=4)r(-w+1,j,2*w-2,1,'#482337');for(let j=-6;j<=6;j+=4)r(j,s+1,1,hip-s-1,'#482337')}
if(y>0)r(x*3,s+1,1,hip-s-1,'#ecd4a7')
if(k=='police')r(x*3+1,s+4,2,3,'#ffc251')
for(let l of [-1,1]){
if(!y&&l==-x)continue
let u=l*(y?w-1:0),v=u-l*p*x*5,b=hip+2-l*p*y
limb(u,s+3,v,b,ink,6);limb(u,s+3,v,b-2,t,4);box(v-2,b-2,5,5,skin)}
if(y<0)r(-w+1,s+3,w*2-2,2,"#20163155");let hair=i==6?'#99908a':'#382530'
box(-5,top,10,11,hair)
if(y>=0){r(-3+x*2,top+3,6,6,skin);r(x*5,top+6,1,2,skin);r(x*2+1,top+5,1,1,ink);r(x*2-2,top+5,1,1,ink);if(i==1)r(-2+x*2,top+7,5,1,ink)}
if(['cap','police','flat','radio'].includes(k)){box(-5,top,10,4,k=='flat'?'#976c49':t);r(-5+x*3,top+3,10,1,ink)}
if(k=='curl'||k=='long'||k=='hood'){let m=k=='hood'?t:hair;r(-5,top,10,3,m);r(-6,top+2,3,10,m);r(3,top+2,3,10,m);if(y<0)r(-4,top+3,8,9,m)}
if(k=='ball')box(5,hip-6,10,10,'#da682c')
if(k=='bag')box(-15,hip-7,10,14,'#bf8752')
if(k=='radio'){box(-17,s-8,15,9,'#757686');for(let j of [-15,-8])box(j,s-6,5,5,ink)}
return a}
const cast=[],frames=new Map()
function init(){
 for(const n of data){
  const c=district.centers.find(v=>v.name===n.block)
  const options=[]
  for(const p of streets.values()){
   const [x,y]=p
   if(Math.abs(x-c.X)>11||y<c.Y-14||y>c.Y+.5||district.elevation(x,y)!==0)continue
   if(Math.abs(x-5.5)<1.5&&y>=0)continue
   options.push(p)
  }
  const pos=n.id===1?[3.5,.5]:n.id===2?[8.5,2.5]:n.id===12?[1.5,1.5]:options.filter(([x,y])=>cast.every(b=>Math.hypot(x-b.X,y-b.Y)>1.8))
    .sort((a,b)=>Math.sin(a[0]*9+a[1]*31+n.id)-Math.sin(b[0]*9+b[1]*31+n.id))[0]
  const actor={...n,options,dir:n.id===1?7:n.id%8,phase:0,wait:n.id%6*.45,turns:0}
  grid44.place(actor,...pos);cast.push(actor)
 }
}
function tick(n,dt){
 n.pose=0
 if(dt<=0||(n.wait-=dt)>0)return
 if(!n.goal){
  for(let i=0;i<16;i++){
   const p=n.options[(n.id*43+(++n.turns)*73)%n.options.length]
   const d=Math.hypot(n.X-p[0],n.Y-p[1])
   if(d<1||d>9||n.id===1&&Math.hypot(p[0]-3.5,p[1]-.5)>2.5)continue
   if(clear44([n.X,n.Y],p)){n.goal=p;break}
  }
  if(!n.goal){n.wait=1;return}
 }
 const a=n.goal[0]-n.X,b=n.goal[1]-n.Y,d=Math.hypot(a,b)
 const step=Math.min(d,dt*(1.02+.14*(n.id%5)))
 const x=n.X+a*step/d,y=n.Y+b*step/d
 if(cast.some(o=>o!==n&&Math.hypot(o.X-x,o.Y-y)<.78)||Math.hypot(hero85.X-x,hero85.Y-y)<.85||!grid44.place(n,x,y)){
  n.goal=null;n.wait=.8;return
 }
 n.dir=(Math.round(Math.atan2(b-a,b+a)*4/Math.PI)+8)%8
 n.phase+=step*3.6;n.pose=1+Math.floor(n.phase)%4
 if(step===d){n.goal=null;n.wait=n.id===1?8:1+n.id%5;n.pose=0}
}
let visible=[]
function draw(f,front){
 const g=f.ctx
 g.save();g.filter='brightness('+f.light.brightness+')'
 for(const n of visible){
  if((n.y>f.hero.y)!==front)continue
  const key=n.id*40+n.dir*5+n.pose
  if(!frames.has(key))frames.set(key,sprite(n,n.dir,n.pose))
  const x=Math.round(n.x),y=Math.round(n.y)
  g.fillStyle='#160f2690';g.beginPath();g.ellipse(x,y-1,9,3,0,0,7);g.fill()
  g.drawImage(frames.get(key),x-20,y-62)
 }
 g.restore()
}
return {cast,world(f){
 if(!cast.length)init()
 const v=f.camera
 visible=[]
 for(const n of cast){
  tick(n,shop85?0:f.dt)
  if(n.x<v.x-20||n.x>v.x+f.width/v.scale+20||n.y<v.y||n.y>v.y+f.height/v.scale+64)continue
  if(district.items.some(o=>o.type==='building'&&n.X<o.x+o.w&&n.Y<o.y+o.d&&Math.max(o.x-n.X,o.y-n.Y,0)<Math.min(o.x+o.w-n.X,o.y+o.d-n.Y,(o.h*4+32)/44)))continue
  visible.push(n)
 }
 visible.sort((a,b)=>a.y-b.y);draw(f,false)
},front(f){draw(f,true)}}
})()
