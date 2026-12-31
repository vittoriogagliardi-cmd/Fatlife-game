// Writer E / B. All cut lines are local to the 168 x 232 source cells.
// Source columns: standing, contact, passing, opposite contact. No 5th frame.
function createMotion(sheet){
 const W=147,H=203,cache=new Map(),templates=new Map()
 const cloth=['e3d8d1','b6a7a5','d49227','78a9c5','322b34','e8dcd1','9e2831','47343c','31503f']
 const outer=['45618b','722634','5d5c38','be6937','414960','6c673c','e2c7a4','28202d','253ca0','a62a30','b72523','4a678e','29222e','996339','2c6e4a','2e5892']
 const pants=['67647a','312c33','78849e','37334e','88333c','273fa3','a92229','37354b','ac8764','67789d','8796b7','a56b3d']
 const shoes=['d9cec4','c1853b','dad6d1','352d34','eee3da','b92b27','302c30','af252c','d7cfbf','355498']
 const rgb=hex=>[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16))
 const [shirts,coats,jeans,kicks]=[cloth,outer,pants,shoes].map(row=>row.map(rgb))
 const [light,ink,scarlet,azure,navy,gold,hide,olive,skin,plum,moss,mustard,khaki,steel]=
 'f5e6d2 211925 b52e30 2693ad 26374d e8a742 945432 65633c ba7752 542b35 243c33 b47837 b2a575 849cb4'.split(' ').map(rgb)
 const abs=Math.abs,limit=(n,a,b)=>Math.max(a,Math.min(n,b))
 const track=[1,2,3,0]
 const phase=h=>h.walking?track[Math.floor(h.cycle)%4]:0
 const key=(a,d,f)=>a.join('/')+'@'+d+'/'+f
 let atlas
 // Head centre and crown, screen-left and screen-right hand centres (x,y).
 // For the carrying hand these coordinates also locate the grip.
 const joints=[
 [[88,26,85,127,0,0],[90,23,56,120,99,122],[90,20,0,0,88,121],[91,23,77,122,0,0]],
 [[86,26,59,128,112,126],[90,23,70,128,0,0],[88,20,59,122,115,119],[90,23,54,121,129,122]],
 [[81,26,54,130,109,129],[80,23,54,130,110,117],[81,20,52,124,109,125],[81,23,54,124,109,128]],
 [[87,26,57,126,104,128],[84,23,46,116,115,118],[81,20,54,116,98,118],[83,23,0,0,87,126]],
 [[81,26,78,129,0,0],[76,23,94,123,0,0],[77,20,71,120,0,0],[77,23,55,120,0,0]],
 [[84,26,59,130,111,125],[82,23,70,128,0,0],[79,20,54,120,111,117],[81,23,42,115,118,116]],
 [[84,26,57,129,114,129],[84,23,56,123,114,124],[84,20,59,113,116,119],[84,23,55,120,114,126]],
 [[85,26,58,125,109,125],[88,23,47,114,117,118],[88,20,62,111,111,122],[87,23,0,0,97,128]]
 ]
 const chest=[15,7,4,-5,-14,0,0,0],turn=[1,.72,0,-.72,-1,-.72,0,.72]
 // Bag bounds and shoe break lines follow the individual contacts. The third
 // entry in each bag box is the top of the bag excluding its handle.
 const bags=[
 [[55,120,141,179],[68,134,137,173],[55,121,137,174],[50,116,137,176]],
 [[29,85,141,179],[40,96,140,181],[29,86,138,174],[25,81,136,172]],
 [[33,67,153,183],[33,67,153,183],[31,65,146,178],[32,65,148,180]],
 [[40,61,144,176],[19,65,139,170],[26,63,137,166],[32,56,134,166]],
 [[49,116,144,181],[46,112,139,175],[59,125,133,170],[67,133,140,175]],
 [[101,134,141,173],[102,131,136,168],[102,140,135,167],[92,142,135,170]],
 [[98,134,148,183],[99,135,145,176],[101,136,144,176],[98,134,149,183]],
 [[82,138,141,177],[94,148,137,169],[81,139,134,166],[74,132,142,179]]
 ]
 const shoeLines=[
 [[197,197],[192,181],[182,184],[182,194]],
 [[199,196],[183,201],[180,192],[176,203]],
 [[200,199],[177,204],[172,195],[203,178]],
 [[197,199],[200,177],[184,171],[199,177]],
 [[198,198],[193,184],[192,192],[188,194]],
 [[194,194],[182,199],[195,178],[174,194]],
 [[201,202],[183,209],[193,195],[208,182]],
 [[199,198],[201,176],[176,193],[181,201]]
 ]
 // Classify once from the original E drawing. The original lighting, folds and
 // occlusions are retained. The mask never depends on the selected colours.
 function template(d,f){
  const cell=d*4+f
  if(templates.has(cell))return templates.get(cell)
  if(!atlas){
   if(sheet.naturalWidth!==672||sheet.naturalHeight!==1856)throw Error('Missing E poses')
   const c=canvas(W*4,H*8),g=c.getContext('2d',{willReadFrequently:true})
   g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
   g.drawImage(sheet,0,0,c.width,c.height);atlas=g
  }
  const src=atlas.getImageData(f*W,d*H,W,H),buf=src.data
  const joint=joints[d][f], [cx,top,lx,ly,rx,ry]=joint
  const face=turn[d],side=d===0||d===4,back=d>4
  const body=cx+[ -5,-3,2,3,5,0,0,-1 ][d],mid=cx+chest[d]
  const parts=new Uint8Array(W*H),active=[],edges=new Int16Array(W*H)
  const [left,right,rim,base]=bags[d][f]
  const grip=(left+right)/2,gy=rim-16
  const soles=shoeLines[d][f]
  for(let i=0;i<parts.length;i++){
   let k=i*4
   if(!buf[k+3])continue
   const x=(i%W+.5)*8/7,y=((i/W|0)+.5)*8/7,t=y-top,u=x-cx
   const r=buf[k],g=buf[k+1],b=buf[k+2],warm=r-b
   let part=0
   if(t<21&&((t<14-u*face*.17)||(r>g*1.72&&r>b*1.44)||u*face>15))part=1
   else if(t<30&&abs(u)<22||t<39&&abs(u-face*3)<9&&d<5)part=0
   else if(lx&&abs(x-lx)<6.8&&y>ly-7.5&&y<ly+9&&r>g*1.24&&g>b*1.08||
           rx&&abs(x-rx)<6.8&&y>ry-7.5&&y<ry+9&&r>g*1.24&&g>b*1.08)part=0
   else if((d===2||d===6)&&x>left&&x<right&&y>=rim&&y<=base&&warm>1)part=7
   else if(y>=soles[x<84?0:1]-3&&warm>=2&&g>=b-5&&r<g*1.52)part=6
   else if(y>=rim-1&&y<=base+1&&x>=left-1&&x<=right+1&&
     ((d<=2||d>=6)&&y>rim+4&&y<base-4&&x>left+3&&x<right-3||
      (warm>3&&r>g*1.06&&b<g*1.75&&g<106||warm>30&&r>1.5*g)))part=7
   else if(y>rim-21&&y<=rim+4&&x>=left-3&&x<=right+3&&warm>12&&r>g*1.52&&b>g*.75)part=7
   else if(y>top+104||y>top+84&&b>r-6&&b>=g)part=5
   else if(warm>31&&r>g*1.24&&g>b*1.09||t<90&&(r>g*1.35&&warm>16)){
    let sleeve=side
    for(const [x0,y0,sign] of [[lx,ly,-1],[rx,ry,1]]){
     if(!x0)continue
     const shoulder=body+sign*(side?0:22)
     const delta=x-(shoulder+(x0-shoulder)*limit((t-47)/(y0-top-47),0,1))
     if((x-body)*sign>12&&abs(delta)<10.3||t>68&&abs(delta)<8.6||t>58&&abs(u)>23)sleeve=true
    }
    part=sleeve?4:3
   }else if(t>34&&t<106&&abs(x-body)<24&&r>55&&g>=b-7&&g>r*.71)part=2
   else if(t>92&&b>r-7)part=5
   else if(t>33&&t<103&&r>g*1.2&&warm>10)part=3
   if(part===7&&d===3&&x>[60,64,62,54][f]-(y-rim)*.13)part=5
   if(part===7&&d===4&&f===3&&x<95&&y>rim)part=5
   if(part===5&&((lx&&abs(x-lx)<6.4&&abs(y-ly)<8)||(rx&&abs(x-rx)<6.4&&abs(y-ry)<8))&&warm>3)part=0
   if(part){parts[i]=part;active.push(i)}
  }
  // The outside seam follows each trouser leg, including both contact poses.
  for(let row=0;row<H;row++){
   let i=row*W
   while(i<(row+1)*W){
    const kind=parts[i];if(kind!==5&&kind!==4&&kind!==6){i++;continue}
    const start=i
    while(parts[i]===kind&&i<(row+1)*W)i++
    for(let j=start;j<i;j++)edges[j]=Math.min(j-start,i-1-j)
   }
  }
  const out={left,right,base,rim,soles,src,parts,active,edges,cx,top,face,body,mid,side,back,grip,gy}
  templates.set(cell,out);return out
 }
 function finishHead(g,d,hat,cx,top,face){
  if(hat<2)return
  g.save();g.scale(7/8,7/8);g.translate(cx,top);g.scale(face<0?-1:1,1)
  g.lineJoin='round';g.lineCap='round'
  const outline='#201523'
  function line(color,w,...p){
   g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
   g.lineWidth=w;g.strokeStyle=color;g.stroke()
  }
  function poly(color,...p){
   g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
   g.closePath();g.fillStyle=color;g.fill();g.lineWidth=1.35;g.strokeStyle=outline;g.stroke()
  }
  function oval(x,y,w,h,col){
   g.fillStyle=col;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill()
  }
  const slope=Math.abs(face),rear=d>4
  g.rotate(-.14*slope)
  if(hat===4||hat===9||hat===10||hat===11){
   oval(-1,11,14,9,'#231721')
   let fade=hat===10,braid=hat===11
   if(fade){
    poly('#3b2323',-14,16,-14,5,-11,0,9,0,13,4,13,12,7,11,0,13,-8,18)
    line('#744638',2,-12,7,-10,3,-4,2,6,2)
    for(let i=0;i<20;i++)oval((i*7%23)-11,3+(i*3%7),.76,.66,'#55342a')
   }else{
    for(let i=0;i<(braid?8:23);i++){
     const x=-13+(i*17%27),y=4+(i*11%9)+.023*x*x
     if(braid){
      const offset=11-i*2.7
      line(outline,5,offset,10,offset-6,1,offset-12,i%3*3,offset-14,12+i%4*3)
      line('#543038',1.6,offset,8,offset-6,1,offset-11,i%3*3,offset-14,10+i%4*3)
     }else{
      oval(x,y,4.2,4.5,'#20131c');oval(x-.4,y-.8,3.2,3.1,'#482b27');oval(x-1,y-2,1.8,1,'#754432')
     }
    }
   }
   if(hat===4){
    poly('#ac3026',-15,13,0,10,15,11,15,16,2,15,-14,20)
    for(let i=-11;i<14;i+=5)oval(i,14-i*.09,1,.85,'#f3cc94')
    if(slope>.1)poly('#9f2d29',-13,15,-20,17,-22,27,-16,23)
   }
  }else if(hat===2||hat===12){
   let blue=hat===12
   poly(blue?'#226076':'#62796b',-18,15,-13,4,-9,0,10,0,14,4,17,15)
   line(blue?'#4ba2ab':'#9cb49c',2,-12,7,-10,3,1,2,9,3)
   poly(blue?'#1e5368':'#51665a',-14,11,3,9,14,11,21,17,12,15,1,15,-12,19,-20,19)
   line(blue?'#6da4b2':'#abb9a1',1.4,-17,17,-8,13,6,11,15,13)
   if(!rear)line('#ecdcbb',1.4,6*slope-2,8,6*slope,5,6*slope+2,8)
  }else if(hat===3){
   poly('#581927',-9,13,11,10,17+slope*5,14,5,16,-9,17)
   poly('#ac3329',-15,12,-14,6,-5,1,6,1,14,4,17,9,14,12,2,13,-13,18)
   line('#ea7956',1.55,-12,8,-5,4,3,3,11,5)
   line('#6c2720',1,-5,2,-1,7,0,12)
  }else{
   const [low,base,hi]=[['#192035','#303856','#58647c'],['#481924','#842632','#bc4840'],['#333227','#63633b','#909156'],['#18141c','#282332','#4b4050']][hat-5]
   poly(base,-14,15,-13,6,-8,0,0,-2,7,0,13,5,15,13,1,15,-13,19)
   for(let i=-11;i<=11;i+=3)line(i<3?hi:low,1,i,13,i*.91,6,i*.6,2+Math.abs(i)*.16)
   poly(base,-15,13,-4,10,8,9,14,10,15,16,4,15,-6,17,-14,20)
   for(let i=-12;i<=13;i+=3)line(i%2?low:hi,1,i,12-i*.1,i+.4,17-i*.1)
  }
  g.restore()
 }
 function sleeveSkin(part,j,t,y,bare){
  return part===4&&((j===16||j===4||j===11)&&bare&&y>(t===5||t===8?81:68)||j===9&&!t&&y>82)
 }
 function pose(a,d,f){
  const id=key(a,d,f)
  if(cache.has(id))return cache.get(id)
  const [cap,tee,j,p,s,bag]=a
  const {left,right,base,rim,soles,src,parts,active,edges,cx,top,face,body,mid,side,back,grip,gy}=template(d,f)
  // Recycle canvases so an iPad never accumulates a canvas per outfit.
  let c
  if(cache.size>=96){
   const oldest=cache.keys().next().value
   c=cache.get(oldest);cache.delete(oldest)
  }else c=canvas(W,H)
  const g=c.getContext('2d')
  const im=g.createImageData(W,H),v=im.data
  v.set(src.data)
  const hood=tee>=1&&tee<=3,closed=j===8||j===10,vest=j===4||j===11
  const bare=[0,4,5,7,8].includes(tee)
  const check=(u,t,base,shade)=>((Math.floor((u+128)/6)&1)+(Math.floor((t+128)/7)&1))===0?ink:
    ((Math.floor((u+128)/6)&1)+(Math.floor((t+128)/7)&1))===1?shade:base
  const baseLook=cap===0&&tee===0&&j===3&&!p&&!s&&!bag
  if(!baseLook)for(const i of active){
   const part=parts[i],k=4*i
   const x=(i%W+.5)*8/7,y=((i/W|0)+.5)*8/7,u=x-body,t=y-top
   const r=v[k],m=v[k+1],b=v[k+2],Y=(r*3+m*5+b*2)/10
   let dye=null,factor=1
   if(part===1){
    if(cap===0)continue
    if(cap!==1){v[k+3]=0;continue}
    if(Y>148&&r-b<55)continue
    dye=navy;factor=Y/78
   }else if(part===5){
    const heel=soles[x<84?0:1],high=[1,2,3,7].includes(s)&&y>=heel-6&&Y>29; if(!p&&!high)continue
    dye=jeans[p];factor=Y/98
    if(p===2&&t>119&&t<157&&Math.cos(.9*t+u*.36)>.88)dye=steel
    if(p===10&&t>119&&t<149&&abs(u)>4)factor*=1.22
    if(p===4&&t>111&&t<129&&abs(u)>9){
     if(t<115||abs(u)<10.3||t>127)dye=plum
     if(abs(abs(u)-14)<1.5&&abs(t-114)<1.2)dye=gold
    }
    if((p===5||p===6)&&edges[i]===2&&abs(u)>9){dye=p===5?azure:light;factor=Math.min(1.05,factor)}
    if(p===9&&y>top+122){
     const t=129+((y-top-122)/(heel-top-122))*35
     if(t<132){dye=light;factor*=.82}
     else if(t<149){dye=skin;factor=.50+Y/420+.07*Math.min(4,edges[i])}
     else dye=t<158&&(Math.floor(t)%5<2)?scarlet:light
    }
    if(high){
     dye=y<heel-3&&s===7?light:kicks[s];factor=Y/106
    }
   }else if(part===6){
    if(!s)continue
    dye=kicks[s];factor=Y/163
    let sole=Y<45||edges[i]<1&&Y>150||y>soles[x<84?0:1]+13
    if(sole)dye=[1,3].includes(s)?ink:light
    else if(s===2&&Math.floor(x+y*.4)%13<2)dye=navy
    else if(s===4&&((x+y)|0)%16<2)dye=steel
    else if(s===8&&Math.floor(x-y*.52)%5<2)dye=navy
    else if(s===9&&Math.floor(x+y*.55)%6<2)dye=light
    else if(s===7&&Math.floor(y)%7<3)dye=light
    else if(s===6&&Y>181)dye=light
    else if(s===5&&Y>188)dye=light
   }else if(part===7){
    if(!bag)continue
    const strap=r>1.55*m&&r>1.28*b
    const ly=y-(gy||125),lx=x-(grip||body)
    dye=bag===1?(strap?hide:mustard):(strap?moss:olive)
    factor=limit(Y/(strap?100:79),.28,1.31)
    if(ly>21&&ly<25)dye=bag===1?hide:olive
    const width=right-left,bx=(x-left)/width,by=(y-rim)/(base-rim)
    if(bag===2&&by>.28&&by<.84&&bx>.12&&bx<.88){
     const u1=bx<.50?bx-.31:bx-.69
     if(Math.abs(u1)<.168){
      dye=by<.41?khaki:by<.49||by>.79||abs(u1)>.14?moss:olive
      if(abs(u1)<.03&&by<.61)dye=hide
      if(abs(u1)<.047&&by>.50&&by<.59)dye=gold
     }
    }
    if(bag===1&&by>.13&&by<.84){
      if(abs(bx-.24)<.048||abs(bx-.76)<.048)dye=hide
      if((abs(bx-.24)<.05||abs(bx-.76)<.05)&&abs(by-.29)<.05)dye=gold
      if(bx>.14&&bx<.86&&abs(by-.79)<.022)dye=hide
    }
    if(ly>30&&ly<35&&abs(abs(lx)-11)<2.8)dye=gold
    if(bag===1&&abs(lx)<4&&ly>34&&ly<38)dye=khaki
    
   }else{
    const sleeve=part===4,inside=part===2,plaid=[9,14,15].includes(j)
    const vneck=abs(x-mid)
    let shirt=inside&&!closed||j===16||vest&&sleeve
    if(shirt){
     if(!tee&&inside)continue
     dye=shirts[tee];factor=Y/(inside?186:121)
     if(tee===6||tee===8)dye=check(u,t,tee===6?scarlet:olive,tee===6?plum:moss)
     if(tee===7)dye=(Math.floor(u+t+180)%5<2||Math.floor(t-u+180)%5<2)?ink:khaki
     if(tee===5&&sleeve)dye=scarlet
     if(bare&&sleeve&&t>(tee===5||tee===8?81:68)){
      dye=skin;factor=Y<40?.63:.54+Y/275
     }
     if(hood&&!back&&vneck>2&&vneck<4&&t>43&&t<62)dye=light
    }else{
     if(j===3)continue
     dye=coats[j];factor=Y/(inside?186:122)
     if(plaid){
      dye=check(u,t,coats[j],j===9?plum:j===14?moss:navy)
      if(Math.floor(t)%14===0||Math.floor(u+96)%12===0)factor*=1.4
      if(j===9&&tee===0&&sleeve&&t>82){dye=skin;factor=.48+Y/265}
     }
     if(j===1||j===12){
      if(j===1&&sleeve)dye=light
      if(t>86&&t<94)dye=t>89&&t<91.5?light:coats[j]
      if(!back&&!side&&abs(vneck-10)<1.5&&t%10<2.8)dye=gold
      const ax=x-mid-11,ay=t-54
      if(j===1&&!back&&Math.hypot(ax,ay)<4.4+1.6*Math.cos(5*Math.atan2(ay,ax)+1.55))dye=gold
      if(j===1&&back&&abs(abs(u)-(t-51)*.65)<1.7&&t>50&&t<70)dye=light
     }
     if(j===6&&abs(x-mid+12-(t%8-4)*.65)<2.5&&t>48&&t<65)dye=scarlet
     if(j===7&&(Math.sin(t+.72*u)>.978||t<44&&sleeve))dye=steel
     if(j===8){
      const h=t+abs(u)*.46
      dye=h<64?coats[j]:h<69?light:h<81?azure:coats[j]
     }
     if(j===10&&(t>55&&t<63||!back&&vneck<.9||sleeve&&abs(u)>22&&abs(u)<25))dye=light
     if([0,2,4,5,11,13].includes(j)){
      if(j===13&&t<43)dye=light
      if([0,4,11].includes(j)&&((t>51&&t<53)||t>88&&t<90))dye=steel
      if(!sleeve&&!back&&vneck>10&&vneck<20&&t>54&&t<66){
       if(t<56||vneck<11||vneck>19||t>65)dye=navy
       if(abs(vneck-15)<1.3&&t<57)dye=gold
      }
      if([2,5,13].includes(j)&&t>72&&t<85&&abs(u)>9&&abs(u)<20)dye=t<76?ink:coats[j]
      if(j===4){
       if(!back&&Math.hypot(x-mid+14,t-54)<3.6)dye=gold
       if(back&&abs(u)<12&&t>47&&t<70)dye=t<49||t>68||abs(u)>10?steel:navy
      }
     }
    }
    if(hood&&!closed&&(back&&t<49+Math.max(0,12-abs(u)*.75)||!back&&t<45+Math.sin(u*.32)*1.6&&abs(u)<16)){
     dye=shirts[tee];factor=Y/(inside?193:130)
    }
   }
   // Narrow exposed forearms and lower legs on outer silhouette edges only.
   const openArm=sleeveSkin(part,j,tee,t,bare)
   if(openArm||p===9&&part===5&&t>126&&y<soles[x<84?0:1]-6){
    const original=src.data,step=x<body?-4:4
    if(!original[k+step+3]||!original[k+step*2+3]){v[k+3]=0;continue}
    if(!original[k+step*3+3]){dye=ink;factor=.8}
    else if(openArm){dye=skin;factor=.49+.078*Math.min(5,edges[i])+.001*Y}
   }
   if(dye){
    factor=limit(factor,0,1.55)
    const dark=limit((Y-15)/29,0,1)
    for(let n=0;n<3;n++)v[k+n]=ink[n]*(1-dark)+dark*(dye[n]*factor*.86+Y*.14)
   }
  }
  g.putImageData(im,0,0)
  finishHead(g,d,cap,cx,top,face)
  cache.set(id,c)
  return c
 }
 function draw(g,h,a){
  g.imageSmoothingEnabled=false
  g.drawImage(pose(a,h.dir,phase(h)),-84,-211,168,232)
 }
 return {pose,phase,draw,W,H}
}

