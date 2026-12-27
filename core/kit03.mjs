// Procedural Kit 03. Bake the four light states without actors at build time.
import {deflateSync} from 'node:zlib'
function be(n){const b=Buffer.alloc(4);b.writeUInt32BE(n>>>0);return b}
function chunk(type,data){
 const b=Buffer.concat([Buffer.from(type),data])
 let crc=-1
 for(const byte of b){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
 return Buffer.concat([be(data.length),b,be(~crc)])
}
function png(w,h,rgba){
 const rows=Buffer.alloc(h*(1+w*4))
 for(let i=0;i<h;i++)rgba.copy(rows,i*(1+w*4)+1,i*w*4,(i+1)*w*4)
 return 'data:image/png;base64,'+Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),
 chunk('IHDR',Buffer.concat([be(w),be(h),Buffer.from([8,6,0,0,0])])),
 chunk('IDAT',deflateSync(rows)),chunk('IEND',Buffer.alloc(0))]).toString('base64')
}
export function bake(t){
const night=t===3, dusk=t===2,lit=[.12,0,.76,1][t],mask=new Uint8Array(514*701);let layer=0;
let seed=1985,R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),N=n=>Math.floor(R()*n)
let W=420,H=432,buf=Buffer.alloc(W*H*4),col=h=>h.match(/../g).map(x=>parseInt(x,16)),cl=v=>Math.min(255,Math.max(0,Math.round(v)))
function dot(x,y,c,a=1){if(x<0||x>=W||y<0||y>=H)return;if(layer)mask[x+y*W]=layer;let k=4*(x+y*W);if(typeof c=='string')c=col(c);for(let i=0;i<3;i++)buf[k+i]=cl(c[i]*a+buf[k+i]*(1-a));buf[k+3]=255}
function line(x,y,X,Y,c,a=1){let l=Math.max(1,Math.abs(X-x),Math.abs(Y-y));for(let i=0;i<=l;i++)dot(Math.round(x+(X-x)*i/l),Math.round(y+(Y-y)*i/l),c,a)}
let P=(i,j,z=0)=>[155+22*(i-j),27+22*(i+j)-4*z]
let tiles=[]
for(let type of ['slab','curb','road','drain'])for(let n=0;n<(type=='drain'?1:6);n++){
W=44;H=48;buf=Buffer.alloc(W*H*4)
let road=type=='road'||type=='drain',base=col(road?'302c42':['937672','967973','876f70','9a7d77','917572','8d7273'][n])
let crack=9+N(23),r=0
for(let y=0;y<44;y++){
r+=N(3)-1
for(let x=0;x<44;x++){
let u=x+y-21,v=y-x+22;if(u<0||v<0||u>=44||v>=44)continue
let d=(R()-.5)*16+(R()<.12?N(50)-25:0)+4*Math.sin(x*.45+y*.3)
if(!road){
if(u==0||v==0)d-=56;else if(u==1||v==1)d+=28;else if(u==43||v==43)d-=25
if((n==2||n==4)&&x==crack+r&&y>7)d-=49
if(type=='curb'&&v>=34){d+= [ -58,-22,46,19,14,10,6,6,1,39 ][v-34];if(v==43||v==42)for(let k=1;k<=4;k++)dot(x,y+k,[86-10*k,63-8*k,71-7*k])}
}else{if(R()<.06)d+=N(50);if(type=='drain'&&v>3&&v<31&&u>4&&u<40)d=(u==5||v==4||v==30||u==39)?34:((u%6<3&&v>6&&v<28)?-33:4)}
dot(x,y,base.map(q=>q+d))
}}
let name=type+n;tiles[name]=buf
}
W=420;H=432;buf=Buffer.alloc(W*H*4)
for(let k=0;k<W*H;k++)dot(k%W,k/W|0,'111522')
for(let j=5;j>=0;j--)for(let i=0;i<11;i++){
let [X,Y]=P(i,j,j>=3?-1:0),t=tiles[j==3&&i==3?'drain0':(j>=3?'road':j==2?'curb':'slab')+N(6)]
for(let k=0;k<44*48;k++)if(t[k*4+3]){
let x=X-22+k%44,y=Y+Math.floor(k/44),c=[...t.slice(k*4,k*4+3)]
let l=Math.exp(-((x-109)**2/2300+(y-135)**2/17000))+.86*Math.exp(-((x-299)**2/2100+(y-290)**2/13000))
let b=(y-x+128)/44
if(j>=3){if(b<3.3)c=c.map(q=>q*.56);let m=Math.exp(-((x-109+N(11))**2)/340)*(.12+R()**6)*(.4+.6*Math.sin(y*17)**2);c=c.map((q,h)=>q+lit*m*[176,86,26][h])}
dot(x,y,c.map((q,h)=>q+lit*l*[52,23,3][h]-(j==0?Math.max(0,1-b)*[42,34,19][h]:0)))
}}
for(let i=0;i<65;i++){let [x,y]=P(R()*10.7,3.04+R()*.23,-1);line(x|0,y|0,(x|0)+N(4),y|0,['bc7650','78605a','252030','e4ad68'][N(4)],.78)}
for(let i of [1,4,8,10]){let [x,y]=P(i,2);for(let k=0;k<9;k++)line(x,y,x+N(9)-4,y-N(8),['47363a','71623b','b08a45'][N(3)])}
let ground=buf;W=514;H=701;buf=Buffer.alloc(W*H*4)
for(let k=0;k<W*H;k++)dot(k%W,k/W|0,'111522')
for(let r=0;r<432;r++)ground.copy(buf,(269+r)*W*4,r*420*4,(r+1)*420*4)
P=(i,j,z=0)=>[155+22*(i-j),296+22*(i+j)-4*z]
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
layer=0;for(let j=0;j<68;j++)for(let u=0;u<198;u++){let x=177+u-(j>>1),y=318+u+Math.ceil(j/2),l=Math.exp(-j/19)*(.65+.25*Math.cos(u*.25));if(u>7&&u<191)dot(x,y,"ff9c40",lit*l*(u>87&&u<111?.19:.51))}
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
return png(W,H,pixels)}
