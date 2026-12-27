(()=>{
// Static layout study. Integration opts in only once movement uses this map.
const blocks=[
['Hardware',2,1,'Big Sal’s Hardware','Soglia centrale arretrata tra due vetrine. Vernici a sinistra, utensili a destra. Il passaggio laterale porta al deposito.',[[0,0,9,14,3,"BIG SAL’S HARDWARE"],[12,0,6,6,1,'SUPPLY'],[12,10,6,4,1,'KEYS']]],
['Grocery',1,1,'Rivera Grocery','Bottega d’angolo con cassette sotto la tenda verde. Il retro della panetteria affaccia sullo scarico merci.',[[0,0,6,8,2,'BAKERY'],[8,0,10,14,3,'RIVERA GROCERY']]],
['Corte',0,1,'Cypress Court','Due corpi a L riparano la corte condominiale. Gradinate, aiuole in muratura e panche lasciano libero il centro.',[[0,0,6,14,4],[6,0,12,5,3]]],
['Basket',0,0,'Handball & Hoops','Campo a due canestri su asfalto verde consumato. Un muro cieco sul fondo separa il campo dalla fascia di servizio.',[[0,0,16,1,1]]],
['Playground',1,0,'Willow Playground','Lo scivolo, le altalene e la sabbiera occupano tre zone distinte. La piccola sede del parco chiude il lato nord.',[[0,0,6,5,1,'PARK']]],
['Lavanderia',2,0,'Coin Laundry','Fila bassa di vetrine con lavanderia e sartoria. Il vicolo tra le due attività raggiunge il cortile tecnico.',[[0,7,10,7,1,'COIN LAUNDRY'],[12,4,6,10,2,'TAILOR'],[0,0,5,3,1]]],
['Dischi',3,0,'Sound Avenue','Fronte compatto su tre lotti stretti. Negozio di dischi tra barbiere e pizzeria, con appartamenti sopra le botteghe.',[[0,0,5,14,2,'BARBER'],[5,3,8,11,3,'RECORDS'],[13,1,5,13,2,'PIZZA']]],
['Officina',3,1,'Ramos Auto','Officina arretrata con due serrande, piazzale di lavoro e pile di pneumatici lungo il muro laterale.',[[0,0,13,7,1,'RAMOS AUTO'],[16,0,2,12,1]]],
['Scuola',4,0,'Public School','Edificio in mattoni a quattro piani, ingresso a gradoni e cortile con campana tracciata sul cemento.',[[0,0,14,6,4,'PUBLIC SCHOOL'],[0,6,5,8,2]]],
['Magazzini',4,1,'Freight Yard','Due capannoni sfalsati con portoni a rullo e banchina. La campata della ferrovia segna il margine est.',[[0,0,10,6,2,'STORAGE'],[0,9,8,5,1,'FREIGHT']]]
]
let g,ox,oy,seed,items=[],B,X,Y
function add(type,x,y,w,d,h,color,z=0,label=''){items.push({id:B+'-'+items.length,B,type,x:X+x,y:Y+y,w,d,h,color,z,label,anchor:'x+w,y+d,z',offset:[0,0],property:['paint','grass','yard','road','walk','sand'].includes(type)?'surface':type=='step'?'stair':'obstacle'})}
const bricks=['#ae5950','#bc7754','#935055','#975448','#b27556']
blocks.forEach(([n,a,b,t,s,list],i)=>{
 B=i;X=a*30-59;Y=b*26-40
 add('road',-6,-6,30,26,0,'#38374d',-1)
 add('walk',-3,-3,24,20,0,'#827784')
 add('yard',0,0,18,14,0,'#565465')
 list.forEach(([x,y,w,d,f,l],j)=>add('building',x,y,w,d,20*f,bricks[(i+j)%5],0,l))
 let box=(x,y,w,d,h,c)=>add('box',x,y,w,d,h,c),paint=(x,y,w,d)=>add('paint',x,y,w,d,0,'#e1c09a')
 function bench(x,y){box(x,y,3,.6,3,'#ac6542');box(x,y,3,.15,6,'#924933')}
 function tree(x,y){add('grass',x,y,2,2,0,'#59654a');box(x+.8,y+.8,.4,.4,14,'#654143');add('crown',x,y,2,2,10,'#536647',12)}
 function fence(x,y,len){for(let k=0;k<len;k++)add('fence',x+k,y,1,.04,12,'#343244')}
 if(i==0){for(let k=0;k<3;k++)box(13+k,7,1,1,5,'#bb8156');fence(10,0,2)}
 if(i==1){for(let k=0;k<4;k++)box(9+k,14.2,.9,.65,4,['#ba463f','#839348','#ec9949','#89a255'][k]);tree(1,11)}
 if(i==2){for(let k=0;k<3;k++)add('step',6+k*.4,8,.4,2,6-2*k,'#998083');tree(14,7);tree(8,11);bench(11,7);bench(13,12);fence(0,14,8)}
 if(i==3){add('grass',1,2,16,11,0,'#426260');for(let x of [1.4,9,16.6])paint(x,2.4,.08,10.2);for(let y of [2.4,12.6])paint(1.4,y,15.2,.08)
 for(let x of [2,16]){add('hoop',x,7.5,.1,.1,19,'#222235');add('paint',x==2?1.5:13,6,3.5,3,0,'#ad6048')}fence(0,14,13)}
 if(i==4){tree(15,1);tree(1,10);bench(3,12);add('sand',11,8,5,4,0,'#ce9963');add('slide',5,7,4,2,12,'#cd5343');add('swing',8,2,5,2,16,'#e19448');fence(0,14,7)}
 if(i==5){for(let k=0;k<3;k++)box(6+k*2,1,1.8,2,6,'#4e6965');fence(0,5,8)}
 if(i==6)bench(14,15)
 if(i==7){for(let k=0;k<4;k++)add('tire',13.5,7+k,1,1,4+k,'#242333');for(let x of [1,6,11])paint(x,8,.1,5)}
 if(i==8){for(let k=0;k<3;k++)add('step',7,6+k,4,1,6-k*2,'#ac9390');for(let k=0;k<6;k++)paint(12+k%2,9+Math.floor(k/2),.9,.9);tree(15,3);bench(7,12)}
 if(i==9){box(0,6,10,2,5,'#887071');for(let y of [0,6,12])box(15,y,1,1,32,'#393849');add('bridge',14,-3,3,20,5,'#494854',32)}
 for(let x of [-2,19])add('lamp',x,15,.2,.2,25,'#302c40')
})
function p(x,y,z=0){return [Math.round(ox+22*(x-y)),Math.round(oy+22*(x+y)-4*z)]}
function poly(c,...a){g.fillStyle=c;g.beginPath();a.forEach(q=>g.lineTo(...p(...q)));g.closePath();g.fill()}
function tile(x,y,w,d,z,c){poly(c,[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z])}
function cube(x,y,w,d,z,h,c,top='#706173'){
 poly(c,[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h])
 poly('#382e4caa',[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h])
 tile(x,y,w,d,z+h,top)}
function line(c,a,b,l=2){g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.moveTo(...p(...a));g.lineTo(...p(...b));g.stroke()}
function render({x,y,w,d,z,h,color:c,type:t,label:l,B:i}){
 let a=x+w,b=y+d,r=()=>((seed=seed*16807%2147483647)/2147483647)
 if(!h){tile(x,y,w,d,z,c)
 if(t=='walk'||t=='road'||t=='yard')for(let j=0;j<w;j++)for(let k=0;k<d;k++){tile(x+j,y+k,.99,.99,z,r()<.5?'#17152a13':'#ffc5a00c');if(t=='road'&&((j==3&&k%3==0)||(k==3&&j%3==0)))tile(x+j,y+k,j==3?.09:1,j==3?1:.09,z,'#bc955f')}
 if(t=='walk'){tile(x,b-.13,w,.13,z,'#c7ab9e');tile(a-.13,y,.13,d,z,'#c7ab9e')}
 if(t=='grass'&&i==3){g.strokeStyle='#e1c09a';g.lineWidth=3;g.beginPath();g.arc(...p(x+8,y+5.5),53,0,7);g.stroke()}return}
 if(t=='lamp'){line(c,[x,y],[x,y,h],5);let [u,v]=p(x,y,h);g.fillStyle='#ffda91';g.shadowBlur=22;g.shadowColor='orange';g.fillRect(u-6,v-8,12,12);g.shadowBlur=0;return}
 if(t=='fence'){for(let j=0;j<5;j++)line('#302c42aa',[x+j/5,y],[x+j/5,y,h],1);line(c,[x,y,h],[a,y,h]);return}
 if(t=='hoop'){line(c,[x,y],[x,y,h],5);cube(x,y-.8,.1,1.6,15,6,'#efe0c8');tile(x+(x%30<10?0:-.6),y-.3,.6,.6,15,'#ed5731');return}
 if(t=='slide'){cube(x,y,1,2,0,12,c);poly('#f48754',[x+1,y,12],[a,y,1],[a,b,1],[x+1,b,12]);return}
 if(t=='swing'){for(let u of [x,a])for(let v of [y,b])line(c,[u,v],[u,y+1,h],5);line(c,[x,y+1,h],[a,y+1,h],6);for(let u of [x+1,x+3]){for(let m of [u,u+1])line('#302735',[m,y+1,h],[m,y+1,3]);tile(u,y+.7,1,.6,3,'#282337')}return}
 cube(x,y,w,d,z,h,c,t=='building'?'#51465a':c)
 if(t=='bridge'){for(let j=0;j<20;j++)tile(x,y+j,3,.4,37,'#272634');for(let k of [.6,2.4])tile(x+k,y,.12,d,38,'#b3a5a2')}
 if(t!='building')return
 for(let side of [0,1]){
 let n=side?d:w
 g.save();g.transform(side?-1:1,1,0,1,...p(side?a:x,side?y:b))
 function rect(u,v,W,H,col){g.fillStyle=col;g.fillRect(u,-v-H,W,H)}
 for(let v=0;v<h*4;v+=5)for(let u=(v%2)*5;u<n*22-10;u+=11)rect(u,v,10,4,r()<.5?'#ffbf841c':'#2b15381a')
 for(let f=0;f<h/20;f++){
 let v=f*80;rect(0,v,22*n,5,'#403044')
 if(!side&&l&&!f){
 let N=22*n,door=Math.floor(n/2)
 rect(0,0,N,58,'#362837')
 for(let j=0;j<n;j++){
 let u=j*22
 if(j==door){rect(u,0,22,51,'#19172b');rect(u+4,3,15,43,'#704438');rect(u+6,16,11,26,'#ffb562');continue}
 if(i==7||i==9){for(let v=4;v<52;v+=5)rect(u,v,22,4,'#777180');continue}
 rect(u+1,8,20,42,'#e59752')
 if(i==5){g.fillStyle='#dad3bd';g.fillRect(u+1,-30,20,20);g.fillStyle='#41394c';g.beginPath();g.arc(u+11,-20,7,0,7);g.fill()}
 else for(let v=12;v<48;v+=12){rect(u,v,22,2,'#553943');for(let k=1;k<20;k+=5)rect(u+k,v+2,4,4+r()*6,['#9d4342','#5a4855','#eed284'][Math.floor(r()*3)])}
 }
 rect(0,55,N,22,i==0?'#ead6ae':i==1?'#35634d':'#712e39');rect(0,54,N,3,i==0?'#264478':'#e5af6a')
 g.fillStyle=i==0?'#a23232':'#ffe6ad';g.font='bold 16px monospace';g.textAlign='center';g.fillText(l,N/2,-60,N-5)
 }else if(n>=4&&i!=3)for(let j=10;j<n*22-22;j+=42){
 rect(j-3,v+15,29,48,'#493044');rect(j,v+19,22,41,r()<.32?'#ffb562':'#393450');rect(j+10,v+19,2,41,'#251d34');rect(j,v+39,22,3,'#241f35');rect(j-4,v+13,31,4,'#bc8b76')}
 }
 rect(0,h*4-5,n*22,5,'#30263c');if(side)rect(0,0,22*n,4*h,'#211d4766')
 g.restore()}
 tile(x,y,w,.18,h,'#ae8980');tile(x,y,.18,d,h,'#ae8980')
 if(w>4&&d>3){cube(x+1,y+1,2,1,h,4,'#716070','#948183');if(l){let m=x+Math.floor(w/2);for(let [u,len] of [[x,m-x],[m+1,a-m-1]])cube(u,b,len,.32,13,1,'#482635',i==1?'#509263':'#bb4840')}}
}
let layer=o=>['road','walk','yard','grass','sand','paint'].indexOf(o.type)+1||7
items.sort((a,b)=>layer(a)-layer(b)||(a.x+a.y+a.w+a.d-b.x-b.y-b.w-b.d)||a.x-b.x||a.z-b.z)
const bounds={minX:-65,maxX:85,minY:-46,maxY:6}
const lots=items.filter(o=>o.type==='walk')
const obstacles=items.filter(o=>o.property!=='surface'&&o.z===0)
function inside(o,x,y,r=0){
 return x>=o.x-r&&x<o.x+o.w+r&&y>=o.y-r&&y<o.y+o.d+r
}
function elevation(x,y){return lots.some(o=>inside(o,x,y))?0:-1}
function canStand(x,y,r=.28){
 return x>=bounds.minX+r&&x<bounds.maxX-r&&y>=bounds.minY+r&&y<bounds.maxY-r&&!obstacles.some(o=>inside(o,x,y,r))
}
// Rasterize each static piece at native scale and keep the cache bounded.
const cache=new Map()
function paint(frame,o,index,x,y,w,h){
 let im=cache.get(o)
 if(!im){
  im=document.createElement('canvas');im.width=w;im.height=h
  g=im.getContext('2d');ox=155-x;oy=296-y;seed=182+index*193
  render(o)
  if(cache.size>=200)cache.delete(cache.keys().next().value)
  cache.set(o,im)
 }
 const c=frame.ctx
 c.drawImage(im,x,y)
}
function world(f){
 if(f.grid.environmentId!=='mott-haven-10')return false
 const {x:left,y:top,scale}=f.camera
 const W=f.width/scale,H=f.height/scale
 const c=f.ctx
 c.save()
 items.forEach((o,i)=>{
  const [u,v]=f.grid.project(o.x,o.y,0)
  const x=Math.floor(u-22*o.d)-36,y=Math.floor(v-4*(o.h+o.z))-36
  const w=Math.ceil(22*(o.w+o.d))+72,h=w+4*(o.h+Math.max(0,o.z))+4
  if(x+w<left||x>left+W||y+h<top||y>top+H)return
  // Fade facades crossing the writer's line of sight.
  const dx=(f.hero.x-u)/22,dy=(f.hero.y-v-32)/22
  const front=Math.min(o.w-dx/2,o.d+dx/2)
  c.globalAlpha=o.h>0&&front>=Math.abs(dx)/2&&dy<2*front&&dy+4*(o.h+o.z)/22>=Math.abs(dx)?.32:1
  paint(f,o,i,x,y,w,h)
 })
 c.globalAlpha=1
 const shade=Math.max(0,1-f.light.brightness)
 if(shade){c.fillStyle='rgba(17,19,64,'+shade+')';c.fillRect(left,top,W,H)}
 c.restore()
 return true
}
return {world,bounds,elevation,canStand,items,spawn:[5.5,1.5],shop:[5.5,.57],
 centers:blocks.map(([name,a,b])=>({name,X:30*a-52.5,Y:26*b-24.5}))}
})()
