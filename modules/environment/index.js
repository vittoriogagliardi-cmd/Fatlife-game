(()=>{
// Static layout study. Integration opts in only once movement uses this map.
const blocks=[
['Hardware',2,1,'Big Sal’s Hardware','Soglia centrale arretrata tra due vetrine. Vernici a sinistra, utensili a destra. Il passaggio laterale porta al deposito.',[[0,9,9,5,2,"BIG SAL’S HARDWARE"],[12,0,6,6,1,'SUPPLY'],[12,10,6,4,1,'KEYS']]],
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
 add('road',-6,-6,30,26,0,'#34283e',-1)
 add('walk',-3,-3,24,20,0,'#986e69')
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
 if(i==8){for(let k=0;k<3;k++)add('step',7,6+k,4,1,6-k*2,'#ac9390');tree(15,3);bench(7,12)}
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
// Kit 03 facade, isolated from the walkable ground.
function sal(t=2){
const night=t===3, dusk=t===2,lit=[.12,0,.76,1][t],mask=new Uint8Array(514*701);let layer=0;
let seed=1985,R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),N=n=>Math.floor(R()*n)
let W=514,H=701,buf=new Uint8ClampedArray(W*H*4),col=h=>h.match(/../g).map(x=>parseInt(x,16)),cl=v=>Math.min(255,Math.max(0,Math.round(v)))
function dot(x,y,c,a=1){if(x<0||x>=W||y<0||y>=H)return;if(layer)mask[x+y*W]=layer;let k=4*(x+y*W);if(typeof c=='string')c=col(c);for(let i=0;i<3;i++)buf[k+i]=cl(c[i]*a+buf[k+i]*(1-a));buf[k+3]=255}
function line(x,y,X,Y,c,a=1){let l=Math.max(1,Math.abs(X-x),Math.abs(Y-y));for(let i=0;i<=l;i++)dot(Math.round(x+(X-x)*i/l),Math.round(y+(Y-y)*i/l),c,a)}
let pt=(a,b,h)=>[177+a-b,318+a+b-h]
function rod(a,b,c,o=1){line(...pt(...a),...pt(...b),c,o)}
function block(x,y,z,w,d,h,f,s,t){
for(let i=0;i<w;i++)rod([x+i,y,z],[x+i,y,z+h],f)
for(let j=1;j<=d;j++)rod([x+w-1,y-j,z],[x+w-1,y-j,z+h],s)
for(let j=0;j<=d;j++)for(let i=0;i<w;i++){dot(...pt(x+i,y-j,z+h),t);dot(...pt(x+i,y-j,z+h-1),t)}
}
const iron=['28202c','141622','64535a'],stone=['a6806d','604953','e3b58a'],brick=['944336','502d36','be6850']
function masonry(w,a,b,side){
for(let z=a;z<b;z++)for(let i=0;i<w;i++){
let j=z>>2,k=i+(j%2)*5,m=(j*31+Math.floor(k/10)*7)%13
let c=z%4==0||k%10==0?(side?'372535':'59343c'):side?['572d38','4d2c3c','62343c','593241'][m%4]:['a64d37','934132','813438','b05540','943b30'][m%5]
let p=pt(side?198:i,side?-i:0,z);dot(...p,c);dot(...p,'201731',R()*.27)
}}
layer=1;masonry(110,0,161,true)
for(let z of [0,79,154])block(198,0,z,2,110,4,'584048','3f3040','77545a')
for(let i of [25,75])for(let z of [18,100]){
block(198,-i,z,1,18,40,...iron)
for(let j=0;j<16;j++)rod([200,-i-j-1,z+2],[200,-i-j-1,z+37],j==8?'221e2c':z==18?'342f43':'494056')
for(let q of [0,19,39])block(198,-i+2,z+q,4,22,2,...iron)
for(let j=0;j<6;j++)rod([202,-i-j*3,z],[202,-i-j*3,z+38],'201c2a')}
block(199,-52,0,4,3,155,...iron)
for(let z=8;z<155;z+=26)block(199,-51,z,5,5,2,...iron)
layer=2;block(0,0,160,198,110,1,'322433','322433','554956')
for(let i=0;i<6400;i++)dot(...pt(N(198),-N(110),161),'1e1a31',R()*.44)
for(let i=0;i<198;i+=22)rod([i,0,161],[i,-110,161],'332d3a',.6)
block(0,-106,161,198,4,9,...brick);block(0,-106,170,198,4,2,...stone)
block(0,0,161,4,106,9,...brick);block(0,0,170,4,106,2,...stone)
for(let [x,y] of [[37,-53],[137,-38]]){
for(let i=0;i<30;i++)for(let j=0;j<24;j++)dot(...pt(x+i+[12,4,-14,2][t],y-j-[9,3,11,2][t],161),"171329",night?.22:.6);block(x,y,161,30,24,3,...iron);block(x+1,y-1,164,28,22,13,'70636a','383240','998882')
for(let z=166;z<176;z+=2)rod([x+4,y-1,z],[x+25,y-1,z],'302733')
for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++)if(i*i+j*j<80)dot(...pt(x+14+i,y-12+j,177),i%3?'282431':'78666a')
}
for(let x of [95,108]){block(x,-84,161,7,7,21,...brick);block(x-1,-83,182,9,9,3,...stone);block(x+1,-85,185,4,4,4,...iron)}
block(194,0,161,4,110,9,...brick);block(194,0,170,4,110,2,...stone)
layer=3;masonry(198,79,171,false)
for(let x of [0,64,128,192]){block(x,3,80,6,3,77,...brick);block(x-1,4,150,8,4,5,...stone)}
for(let x of [13,39,77,103,141,167]){
block(x,1,95,17,1,44,...iron)
for(let i=2;i<15;i++)for(let z=98;z<137;z++){
let warm=[[13],[ ],[39,103,167],[13,77,103,167]][t].includes(x)
dot(...pt(x+i,1,z),(N(31),N(29),N(10),N(10),warm)?[239,148,60]:[56,52,65+N(12)])
if(z>129||i<4||i>12)dot(...pt(x+i,1,z),'201c31',.53)}
for(let z of [97,116,118,136])rod([x,2,z],[x+16,2,z],'241b29')
rod([x+8,2,97],[x+8,2,136],'2d1f2c')
block(x-2,4,92,21,5,3,...stone);block(x-2,3,139,21,4,4,...stone)
if(x==141||x==13){block(x+2,8,95,14,7,9,'ad9581','625260','d2bca1');for(let z=97;z<104;z+=2)rod([x+3,8,z],[x+12,8,z],'443442')}}
block(-1,4,154,200,5,4,...iron)
for(let i=0;i<198;i+=6)block(i,6,155,3,3,6,...stone)
block(-1,7,161,201,8,4,...stone);block(-1,3,169,201,7,3,...stone)
layer=4;let D=(u,z,c,a=1)=>dot(177+u,318+u-z,c,a)
function box(u,z,w,h,c,a=1){for(let i=0;i<w;i++)for(let j=0;j<h;j++)D(u+i,z+j,c,a)}
function trim(u,w){box(u,0,w,60,'281c26');box(u+1,1,1,57,'b97446');box(u+2,1,1,57,'673934')}
for(let u=0;u<198;u++)for(let z=0;z<80;z++){
let joint=z%5==0||(u+Math.floor(z/5)*5)%11==0
D(u,z,joint?'56383b':['994c37','ab5539','824037','b65c39'][Math.floor((u+Math.floor(z/5)*5)/11+z/5|0)%4])
D(u,z,'331d30',R()*.33)}
for(let u of [0,191]){box(u,0,7,5,'513a39');box(u,5,7,1,'c58e66');box(u,54,7,4,'5e3431')}
for(let b of [7,112]){
box(b,0,79,60,'261a24');box(b+2,2,75,7,'60322a');box(b+2,9,75,2,'d69553')
for(let u=0;u<75;u++)for(let z=12;z<56;z++)D(b+2+u,z,[135+z*2+N(18),48+z*2+N(20),20+z*.65])
for(let i=0;i<3;i++){
let a=b+3+25*i
box(a,52,21,2,'ffe89c');box(a,48,21,2,'844427')
if(b==7&&i==2||b==112&&i==2){
for(let j=0;j<5;j++){let v=a+2+j*4,l=11+N(13);box(v,44-l,1,l,'573127');box(v-1,43,4,3,'402333');box(v,45,3,1,'baa282');box(v,44-l,2,6,'a32f1d')}
box(a,21,22,2,'632c21')
for(let j=0;j<4;j++){box(a+j*5,12,4,8,'874028');box(a+j*5,19,4,1,'ebb663')}
}else if(b==112){
box(a,43,22,2,'48202a')
for(let j=0;j<3;j++){let v=a+1+j*7,c=['c2411b','a22c21','36436a','263552','425070','a06328'][i*3+j]
box(v+3,39,1,4,'4d2819');box(v,18,7,20,'43222a');box(v+1,20,5,19,c);box(v+3,20,1,18,'1c1834',.6);box(v+1,37,5,1,'ffc170',.8);box(v+1,31,5,1,'ffca87',.4)}
}else{
for(let j=0;j<3;j++){let z=13+11*j;box(a,z-1,22,2,'4b2224');for(let t=0;t<4;t++){let v=a+t*5;box(v,z+1,5,8,'492834');box(v,z+2,4,6,['bf3922','f0bb53','55618c','ede2b8'][N(4)]);box(v,z+4,4,2,'ffeab6');box(v,z+8,4,1,'fff1be');box(v,z+2,1,5,'fffacb',.5)}}}
for(let z=12;z<52;z++)D(a+((z>>1)+5)%22,z,'ffe4c5',.25)
trim(a-2,3)}
trim(b+76,3)}
box(87,0,24,61,'211522');box(90,1,18,55,'482027')
for(let z=12;z<52;z+=9){for(let u=92;u<108;u+=3)box(u,z,2,3+N(5),'ef9033',R()*.7);box(91,z-1,17,1,'b46027')}
box(90,53,18,3,'ffbb48');box(92,54,14,2,'fff197');box(90,0,18,2,'d99c67');trim(86,4);trim(108,4)
for(let x of [0,81,110,191]){
block(x,5,0,7,5,59,...brick)
for(let z=4;z<55;z+=4)rod([x,5,z],[x+6,5,z],'582a2d')
block(x-1,6,0,9,6,7,...stone);block(x-1,6,53,9,6,4,...stone)}
for(let x of [7,117]){block(x,5,7,74,5,3,...stone);block(x,4,51,74,4,3,...iron)}
for(let j=0;j<9;j++){rod([88,-j,0],[109,-j,0],j%4?'b07551':'7f4839');rod([88,-j,1],[88,-j,56],j%3?'693428':'3a2326')}
block(87,2,0,23,2,1,...stone)
block(-1,6,57,200,6,2,...iron)
D=(u,z,c,a=1)=>dot(171+u,324+u-z,c,a)
box(0,58,198,22,'482634');box(1,60,196,19,'f5dab0');box(1,78,196,1,'fff1d3');box(1,59,196,1,'b88a69')
let font={B:'64656'.replace('64656','65656'),I:'72227',G:'74557',S:'74717',A:'25755',L:'44447',H:'55755',R:'65655',D:'65556',W:'55575',E:'74647',"'":'22000'}
let u=10
for(let c of "BIG SAL'S HARDWARE"){
if(c==' '){u+=5;continue}
for(let r=0;r<5;r++)for(let j=0;j<3;j++)if(+font[c][r]&(4>>j))box(u+3*j,73-r*3,3,3,u<95?'ac2424':'173963')
u+=10}
for(let k=0;k<620;k++)D(N(198),60+N(19),'7b412b',R()*.42)
for(let i=0;i<9;i++)box(i*22,60,1,19,'723b32',.18)
block(-1,6,79,200,6,2,...iron)
block(67,14,91,60,14,3,...iron)
for(let i=68;i<127;i+=4)rod([i,14,94],[i,14,114],'231b29')
for(let z of [96,110,114])rod([67,14,z],[127,14,z],'171723')
for(let x of [67,126]){rod([x,14,114],[x,0,114],'272232');rod([x,14,91],[x,0,82],'231b29')}
for(let x of [116,124])rod([x,15,93],[x,15,141],'1e1926')
for(let z=94;z<142;z+=5)rod([116,15,z],[124,15,z],'29212c')
layer=4
D=(u,z,c,a=1)=>dot(177+u,318+u-z,c,a)
for(let x of [10,35,60,115,140,165]){
 for(let i=0;i<20;i++)for(let z=11;z<51;z++){
 let q=(i+Math.floor(z*.43))%30
 if(q<5||q==7)D(x+i,z,'ffeed1',q===0?.34:.13)
 }
 box(x,10,20,1,'ffcc74',.8)
 box(x,49,20,1,'fff1c1',.84)
}
box(91,16,16,32,'221d30',.55)
box(92,11,14,2,'a2492f')
box(104,17,1,10,'ffda85')
box(92,37,14,8,'381e32')
for(let [n,bits] of ['75557','75744','74747','57555'].entries())for(let i=0;i<3;i++)for(let j=0;j<5;j++)if(+bits[j]&(4>>i))D(92+n*4+i,43-j,'ff753e')
for(let x of [8,118]){
 rod([x,6,53],[x+72,6,53],'ffb758')
 for(let j=0;j<73;j+=8)rod([x+j,6,54],[x+j,6,56],'301d31')
}
for(let x of [2,83,112,193]){
 for(let z=9;z<53;z+=4)rod([x,6,z],[x+3,6,z],'e49762',.44)
 rod([x-1,6,9],[x-1,6,52],'df8856',.7)
}
layer=1
function side(i,z,c,a=1){dot(375+i,516-i-z,c,a)}
for(let i=0;i<109;i++)for(let z=0;z<12;z++)side(i,z,z===11?'9d6859':'322438',.8)
for(let [v,h,col] of [[5,17,'e3c69d'],[13,21,'e88e50'],[9,13,'cdb79f'],[58,22,'db785d']]){
for(let i=0;i<8;i++)for(let z=0;z<14;z++)if(R()>.08)side(v+i,h+z,z===11||z===7||z===6||z<4&&R()<.45?'392337':col,.88)
}
for(let k=0;k<2;k++){
let points=[[0,6],[4,15],[3,4],[8,13],[6,5],[12,14],[9,1],[15,11],[17,6],[18,10],[21,14],[19,4],[24,10],[21,1],[4,0],[22,3]]
for(let n=1;n<points.length;n++){
let [[a,b],[d,e]]=points.slice(n-1,n+1)
rod([199,-31-a,6+b+k],[199,-31-d,6+e+k],k?'caaba2':'231932')
}}
for(let i=0;i<4;i++)rod([200+i,-3,8],[200+i,-3,154],['231932','8a5e54','5c414b','27192c'][i])
for(let z=11;z<151;z+=27)rod([199,-3,z],[204,-3,z],'b5896a')
const pixels=buf
const tones=[
[[1.31,1.12,.94],[.78,.85,1.14],[1.48,1.27,1.08],[1.38,1.07,.82],[1.19,1.04,.92]],
[[1.29,1.36,1.45],[1.04,1.15,1.28],[1.53,1.58,1.61],[1.13,1.12,1.15],[1.11,1.12,1.14]],
[[1.17,.73,.68],[1.45,.85,.58],[1.47,.85,.63],[.78,.57,.76],[.8,.61,.8]],
[[.32,.35,.64],[.31,.39,.72],[.48,.57,.93],[.38,.35,.63],[.37,.38,.64]]][t]
for(let j=0;j<H;j++)for(let i=0;i<W;i++){
let p=i+j*W,k=p*4,r=pixels[k],g=pixels[k+1],b=pixels[k+2],m=mask[p],u=i-177,z=i+141-j,v=(j-i-141)/2,A=u+v
if(r==17&&g==21&&b==34)continue
let bright=0,shadow=1,spill=0,ref=0
if(!m){
if(t==0&&A>147+v*.85||t==1&&v<9||dusk&&v<37&&A>v*.7)shadow=.67
if(v<67&&A>6&&A<192)spill=lit*Math.exp(-v/21)*(.68+.3*Math.cos(A*.25))
if(v>68)ref=lit*(Math.exp(-((i-182)**2)/300)+.6*Math.exp(-((i-241)**2)/110))*(.12+Math.sin(j*89)**14*.52)*(.3+(i*31+j*19)%23/25)
}
if(m==3){
if(z<157&&z>[149,139,145,155][t])shadow=.58
if(r>205&&g>95&&b<83)bright=1
if(r==56&&g==52&&!night)bright=.15
}
if(m==4){
if(z<57&&z>6&&r>115&&g>39)bright=[.23,.1,.76,1][t]
if(z>=46&&z<70&&r>110)bright=lit*.55
if(z<10)spill=.3*lit
}
for(let h=0;h<3;h++){
let c=pixels[k+h],base=c*tones[m][h]*shadow+(night?[1,4,13]:dusk?[9,3,11]:[3,5,8])[h]
if(shadow<1)base+=[0,5,16][h]
pixels[k+h]=cl(base*(1-bright)+bright*c*[1.16,1.12,1][h]+spill*[111,52,10][h]+ref*[223,98,19][h])
}}
return new ImageData(buf,W,H)
}
function render({x,y,w,d,z,h,color:c,type:t,label:l,B:i}){
 let a=x+w,b=y+d,r=()=>((seed=seed*16807%2147483647)/2147483647)
 if(t==='building'&&l.startsWith('BIG SAL')){
  const [u,v]=p(x,b)
  g.putImageData(sal(),u-177,v-318);return
 }
 if(t==='crown'){
  const [u,v]=p(x+1,y+1,z+h)
  for(let k=0;k<700;k++){
   let A=r()*6.28,D=Math.sqrt(r())*38,j=D*Math.sin(A)
   g.fillStyle=['#282239','#383441','#515038','#797037','#a78744'][Math.min(4,Math.max(0,Math.floor(2-j/19+r()*2-1)))]
   g.fillRect(u+Math.floor(D*Math.cos(A))-4,v+Math.floor(j)-4,6+r()*7|0,5+r()*6|0)
  }return
 }
 if(t==='fence'){
  for(let j=0;j<6;j++)for(let k=0;k<6;k++)for(let s of [1,-1]){
   let m=x+j/6,q=z+2*k
   line('#231d32aa',[m,y,q],[m+1/6,y,q+2*s],1)
  }
  line('#3f3240',[x,y],[x,y,h],3);line('#b08577',[x,y,h],[a,y,h],2);return
 }
 if(t==='hoop'){
  const dir=x< -50?1:-1
  line('#202031',[x,y],[x,y,h],6)
  cube(x,y-.8,.1,1.6,15,7,'#ebc19b','#ffddaa')
  const [u,v]=p(x+.45*dir,y,16)
  g.fillStyle='#efe0b9';g.fillRect(u-12,v-23,24,20)
  g.strokeStyle='#5e3842';g.lineWidth=2;g.strokeRect(u-6,v-13,12,10)
  for(let k=-8;k<=8;k+=4){g.fillStyle='#dbcab8';g.fillRect(u+k,v,1,10)}
  g.fillStyle='#bd4123';g.fillRect(u-10,v-2,20,4);return
 }
 if(t==='slide'){
  for(let k=0;k<6;k++)cube(x+k*.18,y,.18,2,0,2+k*2,'#962f28','#ebac57')
  poly('#d49776',[x+1,y,12],[a,y,1],[a,b,1],[x+1,b,12])
  for(let v of [y,b]){
   line('#942e23',[x,v,2],[x+1,v,17],4);line('#ffc574',[x+1,v,12],[x+1,v,17],3)
   line('#c93c26',[x+1,v,13],[a,v,2],5);line('#ffc574',[x+1,v,14],[a,v,3],2)}
  return
 }
 if(t==='tire'){
  const [u,v]=p(x+.5,y+.5)
  for(let j=0;j<h*4;j+=8)for(let k=0;k<8;k++){
   g.fillStyle=k===7?'#554455':'#211c2c';g.beginPath();g.ellipse(u,v-j-k,17,9,0,0,7);g.fill()
   if(k===7){g.fillStyle='#171626';g.beginPath();g.ellipse(u,v-j-k,8,4,0,0,7);g.fill()}
  }return
 }
 if(!h){
  tile(x,y,w,d,z,c)
  if(t==='walk'||t==='road'||t==='yard')for(let j=0;j<w;j++)for(let k=0;k<d;k++){
   const X=x+j,Y=y+k
   if(t==='road'){
    if(j>=3&&j<27&&k>=3&&k<23)continue
    if((j===0&&k%3===0)||(k===0&&j%3===0))tile(X,Y,j===0?.09:1,j===0?1:.09,z,'#c29665')
    if(k===23&&j%9===4){tile(X,Y,.9,.7,z,'#211d31');for(let m=0;m<8;m++)tile(X+m*.11,Y,.045,.66,z,'#594651')}
    if(k>=23&&j%8===3)for(let m=0;m<50;m++){
     let [u,v]=p(X+r(),Y+r(),z);g.fillStyle='#ed834936';g.fillRect(u,v,1+r()*10|0,1)
    }
   }else{
    tile(X,Y,.98,.98,z,r()<.5?'#23143316':'#ffb9890d')
    line('#eeafa344',[X,Y,z],[X+.98,Y,z],1)
    if(r()<.18){let u=X+r()*.7;for(let m=0;m<7;m++){let n=u+(r()-.5)*.24;line('#311f3355',[u,Y+m*.13],[n,Y+(m+1)*.13],1);u=n}}
    if(t==='walk'&&k===19)for(let m=0;m<6;m++){let [u,v]=p(X+r(),Y+.8+r()*.15);g.fillStyle=m%2?'#49283b':'#d7823b';g.fillRect(u,v,3,1)}
   }
  }
  if(t==='walk'){
   for(let j=0;j<w;j++){tile(x+j,b-.18,.98,.18,z,'#be9180');tile(x+j,b-.05,.98,.05,z,'#694354')}
   tile(a-.13,y,.13,d,z,'#c7ab9e')
  }
  if(t==='grass'&&i===3){
   for(let X of [1.4,14])for(let Y of [3.7,7.3])for(let j=0;j<4;j++)tile(x+X+j*.4,y+Y,.07,.24,0,'#efc992')
 
   for(let k=0;k<1200;k++)tile(x+r()*15.9,y+r()*10.9,.05,.1,z,'#b0876344')
   for(let m of [3.8,8,12.2]){
    g.strokeStyle='#efc992';g.lineWidth=2;g.beginPath();g.arc(...p(x+m,y+5.5),m===8?53:45,0,7);g.stroke()
   }
  }
  if(t==='yard'&&i===8)for(let k=0;k<10;k++){let X=x+10+k%2,Y=y+8+(k>>1);tile(X,Y,.95,.95,0,'#e4b79b');tile(X+.07,Y+.07,.81,.81,0,c)}
  if(t==='sand'){
   for(let j=0;j<320;j++){let [u,v]=p(x+r()*w,y+r()*d);g.fillStyle=j%2?'#b68b62':'#eed39c';g.fillRect(u,v,2,1)}
   for(let j=0;j<w;j++)for(let v of [y,b-.2])tile(x+j,v,.96,.2,0,'#80513e')
   for(let j=0;j<d;j++)for(let u of [x,a-.2])tile(u,y+j,.2,.96,0,'#966040')
  }
  if(t==='yard'&&i===7)for(let k=0;k<110;k++){
   let m=r()*11,n=7+r()*6;tile(x+m,y+n,.16,.28,0,'#25192c55')
  }
  if(t==='yard'&&i===4)for(let j=0;j<125;j++){let [u,v]=p(x+r()*17,y+r()*13);g.fillStyle='#cca24d';g.fillRect(u,v,3,2)}
  return
 }
 if(t=='lamp'){line(c,[x,y],[x,y,h],5);let [u,v]=p(x,y,h);g.fillStyle='#ffda91';g.shadowBlur=22;g.shadowColor='orange';g.fillRect(u-6,v-8,12,12);g.shadowBlur=0;return}
 if(t=='swing'){
  for(let u of [x,a])for(let v of [y,b])cube(u-.12,v-.12,.24,.24,0,2,'#674135','#c79557')
  for(let u of [x+1,x+3])for(let m of [u,u+1])for(let j=4;j<16;j++)tile(m,y+1,.07,.07,j,'#edc586')
 for(let u of [x,a])for(let v of [y,b])line(c,[u,v],[u,y+1,h],5);line(c,[x,y+1,h],[a,y+1,h],6);for(let u of [x+1,x+3]){for(let m of [u,u+1])line('#302735',[m,y+1,h],[m,y+1,3]);tile(u,y+.7,1,.6,3,'#282337')}return}
 cube(x,y,w,d,z,h,c,t=='building'?'#51465a':c)
 if(t=='bridge'){
  for(let j=0;j<20;j++){
   const Y=y+j
   for(let k=0;k<4;k++)line('#a37459',[a,Y+k*.25,33],[a,Y+k*.25,36],1)
   line('#ab8069',[a,Y,37],[a,Y,41],2)
   line('#8d665a',[a,Y,41],[a,Y+1,41],2)
   line('#251c32',[a,Y,34],[a,Y+1,34],3)
   for(let m of [.6,2.4])tile(x+m-.1,Y,.3,.44,37,'#493538')
  }
 for(let j=0;j<20;j++)tile(x,y+j,3,.4,37,'#272634');for(let k of [.6,2.4])tile(x+k,y,.12,d,38,'#b3a5a2')}
 if(t==='box'&&i===1){
  for(let m=0;m<4;m++)for(let n=0;n<3;n++)cube(x+m*.22,y+n*.19,.18,.17,h,.8,c,m%2?'#e59a43':c)
  for(let k=0;k<4;k++)tile(x+k*.22,b,.03,.02,h,'#352438')
  for(let k=0;k<h;k+=1.2)line('#643529',[x,b,k],[a,b,k],2)
 }
 if(t==='box'&&w===3){
  for(let k=0;k<4;k++)line('#532732',[x,y+k*.14,h],[a,y+k*.14,h],1)
 }
 if(t!='building')return
 // Native-pixel runs in face coordinates, one screen row of shear per column.
 for(const side of [0,1]){
 const n=side?d:w,L=n*22,H=h*4,[U,V]=p(side?a:x,side?y:b)
 function rect(u,v,W,H,col){
  g.fillStyle=col
  for(let k=Math.max(0,u|0);k<Math.min(L,u+W);k++)g.fillRect(U+(side?-1:1)*k,V+k-(v|0)-(H|0),1,H|0)
 }
 const dark='#271d32',cream='#ffd69b',iron='#443140',sand='#ba8066',ink='#17172a'
 const pick=arr=>arr[Math.floor(r()*arr.length)]
 const bright=['#ffe68a','#ff9338','#e4742d','#ffcd64']
 rect(0,0,L,H,side?'#3b2536':'#61323a')
 for(let v=0;v<H;v+=4)for(let k=-((v/4)%2)*5;k<L;k+=10){
  rect(k,v,9,3,side?pick(['#4d2b3e','#552d41','#613341']):pick([c,'#984238','#ae513b','#773039']))
  rect(k+1,v+2,7,1,'#ffb67830')
 }
 rect(0,0,L,9,iron);rect(0,9,L,2,sand)
 function poster(u,v,w,h){
  rect(u,v,w,h,pick(['#e4b173','#bf5340','#d3c7ac']))
  for(let j=2;j<h;j+=3)rect(u+1,v+j,w-2-r()*3,1,iron)
  rect(u+2,v+6,w-4,5,dark)
 }
 function text(s,u,v,max,col,size=15){
  const cv=document.createElement('canvas');cv.width=max;cv.height=size+3
  const q=cv.getContext('2d');q.font='900 '+size+'px monospace';q.fillStyle='white';q.textAlign='center'
  q.fillText(s,max/2,size,max)
  const data=q.getImageData(0,0,max,size+3).data
  for(let j=0;j<data.length;j+=4)if(data[j+3]>95)rect(u+j/4%max,v+size-Math.floor(j/4/max),1,1,col)
 }
 for(let f=0;f<h/20;f++){
  const v=f*80
  if(!side&&l&&!f){
   const door=Math.floor(n/2),sign=['#99372e','#236154','','','','#29617a','#842339','#952b24','#564047','#3f4658'][i]
   rect(0,0,L,57,dark)
   for(let j=0;j<n;j++){
    const u=j*22
    if(j===door){
     rect(u+1,0,20,51,ink);rect(u+4,2,15,45,'#76372a');rect(u+5,16,13,28,'#b65528')
     for(let k=0;k<4;k++)rect(u+6,19+k*6,11,3,pick(bright))
     rect(u+15,13,1,9,cream);rect(u,0,22,2,sand);rect(u+3,47,17,3,cream);continue
    }
    if(i===7||i===9){
     for(let k=2;k<51;k+=4){rect(u,k,22,3,'#635461');rect(u,k+2,22,1,'#988380')}
     if(j%4===0){rect(u,0,5,55,iron);for(let k=2;k<23;k+=6)rect(u,k,4,3,'#e29a37')}
     if(j%4===1)text('NO PARKING',u,23,43,ink,7)
     continue
    }
    rect(u+1,10,20,40,'#dc7432');rect(u+1,47,20,2,'#fff2a1')
    if(l==='COIN LAUNDRY'){
     rect(u+1,9,20,25,'#ddd1ab');rect(u+2,30,18,3,iron);rect(u+3,31,5,1,'#50e4df')
     for(let k=-8;k<=8;k++){let s=Math.floor(Math.sqrt(64-k*k));rect(u+11-s,20+k,s*2,1,k>5?iron:'#23314c')}
     rect(u+7,15,9,2,'#71849d');rect(u+5,21,2,4,cream)
    }else if(i===8){
     rect(u+2,10,18,35,iron);rect(u+4,12,14,32,'#ec983e');rect(u+10,11,2,33,dark);rect(u+2,30,18,2,dark)
    }else if(l==='BARBER'){
     for(let k=12;k<45;k++)rect(u+6,k,8,1,['#da3823','#ffdfb8','#324267','#ffdfb8'][k>>2&3])
    }else for(let k=12;k<46;k+=11){
     rect(u+1,k,20,2,iron)
     for(let m=2;m<20;m+=5){
      let C=pick(['#b53322','#f7a622','#296474','#a6a64a','#f7cb7d'])
      rect(u+m,k+2,4,5+r()*4,C);rect(u+m,k+4,4,1,cream)
     }
     if(l==='RECORDS'){rect(u+4,k+2,12,9,ink);rect(u+8,k+5,4,3,pick(bright))}
    }
    for(let k=0;k<29;k++)rect(u+2+(k>>1),12+k,2,1,'#fff0cc40')
    rect(u,8,22,2,sand);rect(u+1,9,1,40,'#ffd77c99')
   }
   rect(0,53,L,25,ink);rect(1,55,L-2,21,sign)
   for(let k=0;k<4;k++)rect(1,54+k*7,L-2,1,'#ffddb325')
   text(l,5,60,L-10,cream,16)
   for(let k=0;k<L;k++)rect(r()*L,55+r()*21,2,1,'#2c173533')
   rect(0,76,L,1,sand);rect(0,52,L,1,cream)
  }else if(i===3||n<=2){
   if(!side&&i===3){text('MOTT HAVEN',18,27,L-36,'#d7ad87',38);for(let k=0;k<8;k++)poster(6+r()*L,5,10,15)}
  }else{
   for(let j=11;j<L-25;j+=42){
    const glow=r()<.39
    rect(j-4,v+11,31,53,dark);rect(j-3,v+16,28,44,iron)
    rect(j,v+18,22,41,glow?pick(bright):'#343047')
    rect(j+1,v+18,4,41,'#20192d60');rect(j+17,v+18,4,41,'#20192d60')
    for(let k=0;k<r()*7;k++)rect(j,v+57-k*3,22,2,'#4e2d38aa')
    rect(j+10,v+18,2,42,ink);rect(j,v+39,22,2,ink)
    rect(j-5,v+12,32,5,sand);rect(j-5,v+16,32,1,cream)
    rect(j-4,v+61,31,4,sand)
    if(r()<.24){rect(j,v+12,20,12,iron);rect(j,v+15,19,10,'#b39582');for(let k=0;k<6;k++)rect(j+2,v+16+k,13,1,k%2?iron:sand)}
   }
   if(f&&L>=110&&!side){
    const m=Math.floor(L/2)-32
    rect(m,v+9,64,5,ink);rect(m,v+30,64,2,ink)
    for(let j=0;j<65;j+=4)rect(m+j,v+12,1,20,ink)
    if(f>1)for(let j=0;j<80;j++){rect(m+5+(j>>1),v+10-j,2,1,ink);rect(m+16+(j>>1),v+10-j,2,1,ink);if(!(j%5))rect(m+5+(j>>1),v+10-j,13,1,iron)}
   }
   if(!f&&i===2&&L>60){rect(9,0,28,54,iron);rect(11,1,23,48,ink);rect(13,27,19,19,'#ec9d48');rect(14,3,17,18,'#643339');rect(28,20,2,4,cream)}
  }
 }
 if(side&&L>45){
  rect(4,0,5,H,ink);rect(5,0,2,H,sand)
  for(let j=5;j<H;j+=30)rect(3,j,7,2,iron)
  for(let k=0;k<5;k++)poster(11+r()*20,4+r()*8,8,17)
  if(L>98)for(let k=0;k<80;k++){let Y=9+Math.floor(6*Math.sin(k*.5)+k%17);rect(42+k,Y,2,2,'#e5bf91')}
 }
 rect(0,H-8,L,8,dark);rect(0,H-6,L,4,sand);rect(0,H-2,L,2,'#efae78')
 if(side)rect(0,0,L,H,'#211d4766')
 }
 for(let k=.5;k<w;k+=.85)tile(x+k,y,.03,d,h,'#332335')
 tile(x,y,w,.18,h,'#ae8980');tile(x,y,.18,d,h,'#ae8980')
 if(w>4&&d>3){
  cube(x+1,y+1,2,1,h,4,'#716070','#948183')
  for(let k=0;k<14;k++)tile(x+1.1+k*.12,y+1.1,.06,.8,h+4,'#322435')
  for(let k=0;k<2;k++)cube(a-2+k*.5,y+1,.32,.32,h,8,'#a74e39','#efad82')
  if(l&&[1,6].includes(i))for(let k=0;k<w*2;k++){
   let u=x+k*.5,C=k%2?'#e1ba86':i===1?'#356850':'#9e3024'
   poly(C,[u,b,13],[u+.5,b,13],[u+.5,b+.42,11],[u,b+.42,11]);cube(u,b+.6,.5,.04,9,1,C,C)
  }
 }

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
 const key=['road','walk'].includes(o.type)?o.type:o.type==='yard'&&![4,8].includes(o.B)?'paving':o
 let im=cache.get(key)
 if(im){cache.delete(key);cache.set(key,im)}
 if(!im){
  im=document.createElement('canvas');im.width=w;im.height=h
  g=im.getContext('2d');ox=155-x;oy=296-y;seed=182+(typeof key==="string"?key.length:index)*193
  render(o)
  if(w>70&&h>70&&!(o.label||"").startsWith('BIG SAL')){
   const r=()=>((seed=seed*16807%2147483647)/2147483647),img=g.getImageData(0,0,w,h),data=img.data
   for(let j=0;j<data.length;j+=4)if(data[j+3]){
    const v=(r()-.5)*(r()<.08?45:15)
    data[j]+=v;data[j+1]+=v;data[j+2]+=v
   }
   g.putImageData(img,0,0)
  }
  if(cache.size>=36){
   const first=cache.keys().next().value
   const old=cache.get(first)
   old.width=0;cache.delete(first)
  }
  cache.set(key,im)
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
 c.fillStyle='#32273c';c.fillRect(left,top,W,H)
 items.forEach((o,i)=>{
  const [u,v]=f.grid.project(o.x,o.y,0)
  const x=Math.floor(u-22*o.d)-48,y=Math.floor(v-4*(o.h+o.z))-48
  const w=Math.ceil(22*(o.w+o.d))+96,h=w+4*(o.h+Math.max(0,o.z))+4
  if(x+w<left||x>left+W||y+h<top||y>top+H)return
  // Fade facades crossing the writer's line of sight.
  const dx=(f.hero.x-u)/22,dy=(f.hero.y-v-32)/22
  const front=Math.min(o.w-dx/2,o.d+dx/2)
  c.globalAlpha=o.h>0&&front>=Math.abs(dx)/2&&dy<2*front&&dy+4*(o.h+o.z)/22>=Math.abs(dx)?.32:1
  if(o.type==='building'){
   c.save()
   const [sx,sy]=f.grid.project(o.x,o.y+o.d,0)
   c.transform(1,1,-1,1,sx,sy)
   for(let j=0;j<20;j++){
    c.fillStyle=o.label&&j<15?'rgba(246,117,43,'+(.32-j*.02)+')':'rgba(24,16,40,'+(.31-j*.015)+')'
    c.fillRect(0,j,o.w*22,1)
   }
   c.restore()
  }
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
