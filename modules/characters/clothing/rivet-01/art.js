// Rivet 01. Separate colour channels for cap, vest and denim. Bag is independent.
function rivet01Art(sheet,art,bags,canvas){
 const W=147,H=203,presets=[[0,0,0],[1,1,1],[2,2,2],[3,3,3]]
 const labels=[['Mattone','Senape','Navy','Avorio'],['Denim','Oliva','Bordeaux','Nero'],['Antracite','Azzurro','Sabbia','Blu'],['Sport','Workwear','Military']]
 const ramps={
  red:['130f19','35101b','5b1722','8c2530','b54641','e08269'],
  olive:['100f14','232212','393916','62602a','8a8646','bcb16b'],
  navy:['110f1b','1a1b30','292c48','39466e','59678e','8894ab'],
  sand:['18131b','432d24','795541','ab805d','d0a978','efd19f'],
  light:['1d1720','3c3742','6c717f','939eae','c2cdda','f4f3ea'],
  coal:['100e14','1f1b22','38323c','514853','716471','a38c86'],
  gold:['270e14','532412','98501c','c88226','eda544','ffcd82'],
  ivory:['21141c','573a36','9d7763','d3ae92','f2d5b8','fff2da'],
  rust:['1a1016','582514','9e471f','d16b2b','ed914a','ffca80'],
  black:['0c0b10','151317','242125','383337','514b4c','766967'],
  blue:['16111b','302735','504c5a','6e6c81','9292a2','c1bac0']
 }
 for(const p in ramps)ramps[p]=ramps[p].map(s=>[0,2,4].map(o=>parseInt(s.slice(o,o+2),16)))
 function tint(v,k,name,t){
  const stops=ramps[name],q=Math.min(4.999,Math.max(0,t)),i=q|0,f=q-i
  for(let j=0;j<3;j++)v[k+j]=Math.round(stops[i][j]*(1-f)+stops[i+1][j]*f)
 }
 function inside(poly,x,y){let ok=false
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
   const [u,v]=poly[i],[m,n]=poly[j];if((v>y)!=(n>y)&&x<(m-u)*(y-v)/(n-v)+u)ok=!ok
  }
  return ok
 }
 const cap=[[318,169],[423,169],[421,221],[398,219],[393,215],[382,220],[370,219],[355,214],[325,223]]
 const left=[[278,282],[330,256],[341,245],[357,265],[372,285],[377,320],[372,407],[309,404],[307,355],[323,336],[331,307],[327,297],[295,290]]
 const right=[[370,250],[427,282],[411,317],[413,345],[426,403],[410,408],[391,340],[388,294]]
 const pants=[[318,424],[324,419],[340,416],[351,418],[378,429],[391,431],[398,429],[410,417],[419,411],[424,439],[440,502],[444,643],[420,640],[411,644],[399,654],[379,661],[365,652],[379,556],[371,496],[361,498],[337,494],[317,456]]
 const leg=[[296,580],[346,580],[355,575],[362,574],[355,601],[359,644],[345,652],[340,648],[328,647],[319,649],[307,660],[291,667],[275,655],[279,595]]
 const thigh=[[336,493],[356,501],[362,510],[366,525],[374,496]]
 const dye=[[null,'gold','navy','ivory'],[null,'olive','red','black'],[null,'light','sand','blue']]

 // Full SE body plus two grip insets stored in the unused margin of the atlas.
 const source=canvas(650,801).getContext('2d',{willReadFrequently:true})
 source.drawImage(art,0,0);source.clearRect(0,0,210,412)
 const base=source.getImageData(0,0,650,801),active=[[],[],[]],v=base.data
 for(let y=170;y<670;y++)for(let x=270;x<446;x++){
  const k=4*(x+y*650),r=v[k],g=v[k+1],b=v[k+2],Y=(3*r+5*g+2*b)/10
  if(v[k+3]<80||Y<21)continue
  if(y<225&&inside(cap,x,y)&&r>g+19&&r-b>19&&!(Y>157&&r-b<60))active[0].push([k,(Y-17)/31])
  if(y>245&&y<408&&(inside(left,x,y)||inside(right,x,y))&&b>=r-20&&b>=g-3&&Math.hypot(x-350,y-299)>8.7)active[1].push([k,(Y-20)/37])
  if(y>408&&(inside(pants,x+.5,y+.5)||inside(leg,x+.5,y+.5)||inside(thigh,x+.5,y+.5))&&(y<638||r-b<60)&&r-g<58)active[2].push([k,(Y-16)/28.5])
 }

 const working=canvas(650,801)
 function colour(img,table,a){
  for(let m=0;m<3;m++)if(a[m])for(const [k,t] of table[m])tint(img.data,k,dye[m][a[m]],t)
 }
 // Only replace the bag after tinting. Protect the original fingers, wrist,
 // red straps and the bit of denim at the inner edge of the grip.
 const inserts=[]
 for(let i=0;i<2;i++){
  source.clearRect(0,0,210,205)
  source.drawImage(art,0,i*206,210,205,0,0,210,205)
  const data=source.getImageData(0,0,210,205).data,patch=[]
  for(let y=0;y<205;y++)for(let x=0;x<210;x++){
   const k=(y*210+x)*4,j=((y+410)*650+x+194)*4
   if(data[k]===v[j]&&data[k+1]===v[j+1]&&data[k+2]===v[j+2]&&data[k+3]===v[j+3])continue
   patch.push([j,data[k],data[k+1],data[k+2],data[k+3]])
  }
  inserts.push(patch)
 }
 const pixels=source.createImageData(650,801)
 function portrait(a,c=canvas(650,801)){
  pixels.data.set(v)
  colour(pixels,active,a)
  if(a[3])for(const [j,r,g,b,alpha] of inserts[a[3]-1]){
   pixels.data[j]=r;pixels.data[j+1]=g;pixels.data[j+2]=b;pixels.data[j+3]=alpha
  }
  c.getContext('2d').putImageData(pixels,0,0);return c
 }
function streetFrame(hd,c){
 const g=c.getContext('2d'),cg=canvas(294,406),h2=cg.getContext('2d')
 g.clearRect(0,0,W,H);g.imageSmoothingQuality='high';h2.imageSmoothingQuality='high'
 h2.drawImage(hd,204,167,271,540,2*(26-810/251),2*(23-1680/520),2*81*271/251,2*168*540/520)
 const e=canvas(168,232),war=e.getContext('2d');war.imageSmoothingQuality='high';war.drawImage(cg,0,0,168,232);war.globalCompositeOperation='source-atop';war.fillStyle='#32162726';war.fillRect(0,0,168,232);g.drawImage(e,0,0,147,203)
 return c
}

 const grips=[[70,121],[82,119],[74,119],[64,123],[53,123],[56,123],[52,119],[45,117],[49,120],[48,116],[51,117],[51,117],[51,117],[43,115],[49,113],[48,118],[74,116],[64,117],[76,113],[82,116],[92,114],[86,114],[94,109],[96,116],[99,120],[98,118],[97,113],[99,119],[97,119],[94,115],[97,110],[87,119]]
 const low=[110,109,108,109,115,117,114,114,115,113,111,113,114,112,112,113,110,109,106,108,111,107,105,107,108,104,104,106,109,108,105,107]
 const cached=[],ctx=canvas(4*W,8*H).getContext('2d',{willReadFrequently:true})
 ctx.drawImage(sheet,0,0)
 function frameInfo(n,d,f){
  if(cached[n])return cached[n]
  const im=ctx.getImageData(f*W,d*H,W,H),p=im.data,t=[[],[],[]]
  const [gx,gy]=grips[n]
  for(let j=0;j<W*H;j++){
   const k=j*4,x=j%W,y=(j/W)|0
   if(p[k+3]<80)continue
   if(d===3&&x>70&&y>56&&y<80&&p[k]>p[k+1]*1.42&&p[k+2]>p[k+1]*.77){const v=.4*p[k]+.6*p[k+1];p[k]=v*.93;p[k+1]=v;p[k+2]=v*1.25}
   const r=p[k],g=p[k+1],b=p[k+2],L=(3*r+5*g+2*b)/10
   if(L<19)continue
   if(y<43&&r>g+18&&r>b+17&&g<b*1.35&&!(L>160&&r-b<60))t[0].push([k,(L-17)/31])
   else if(y>=46&&y<low[n]&&b>=r-13&&b>g+9)t[1].push([k,(L-20)/37])
   else if(y>=low[n]&&r-b<44&&r-g<39&&!(y>149&&r>b+23&&g>b+4)&&
     !(Math.abs(x-gx)<6&&Math.abs(y-gy)<6))t[2].push([k,(L-16)/28.5])
  }
  return cached[n]={im,t}
 }
 const temp=canvas(W,H),q=temp.getContext('2d'),img=q.createImageData(W,H)
 function pose(a,d,f,c=canvas(W,H)){
  const n=d*4+f
  if(n===4)return streetFrame(portrait(a,working),c)
  const {im,t}=frameInfo(n,d,f),[x,y]=grips[n],model=a[3]
  img.data.set(im.data);colour(img,t,a);q.putImageData(img,0,0)
  const g=c.getContext('2d'),far=d>=3&&d<=5
  g.clearRect(0,0,W,H)
  if(!far)g.drawImage(temp,0,0)
  const width=[60,52,30,51,60,51,30,52][d]*[1,1.08,1.15][model]
  const h=[44,48,50][model]
  g.save()
  g.translate(x,y)
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
  g.scale(d>=5||d===3?-1:1,1)
  g.drawImage(bags[model],-183*width/229,-42*h/183,368*width/229,240*h/183)
  g.restore()
  if(far)g.drawImage(temp,0,0)
  else{
   g.save();g.beginPath();g.ellipse(x,y-3,6.1,6.5,0,0,Math.PI*2);g.clip()
   g.drawImage(temp,0,0);g.restore()
  }
  g.save();g.globalCompositeOperation='source-atop';g.fillStyle='#32162726';g.fillRect(0,0,W,H);g.restore()
  return c
 }
 return {portrait,pose,presets,labels,W,H,rivet:true}
}
