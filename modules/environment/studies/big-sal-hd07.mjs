// Environment study only. Coordinates relative to the left jamb of the building footprint.
// Map to the historical district with Xworld = Xlocal + 1, Yworld = Ylocal.
export const footprint=[0,-5,9,0]
export const surfaces=[
 ['front',-3,0,12,2,0],['alley',9,-5,12,0,0],
 ['yard',0,-11,12,-5,0],['road',-3,2,12,5,-1]
]
// Provisional keep-outs from Master Control HD. Props owns the sprites.
export const props=[['lamp',-1.65,1.55,.41],['hydrant',-.65,1.52,.38],['bins',9.32,-4.25,.78]]
export const points={door:[4.5,.48],spawn:[4.5,1.5],corner:[10.5,1],alley:[10.5,-2.5],bend:[10.5,-6.5],yard:[5,-8],loading:[4.5,-10.45],staff:[7.45,-10.45],hydrantPass:[-.65,.55],street:[4.5,2.5]}
export function elevation(x,y){
 return surfaces.find(([,a,b,c,d])=>x>=a&&x<c&&y>=b&&y<d)?.[5]
}
export const project=(x,y,z=elevation(x,y))=>[32*(x-y),16*(x+y)-4*z]
export const inverse=(u,v,z)=>[u/64+(v+4*z)/32,-u/64+(v+4*z)/32]
export function clear(x,y,r=.28,occupied=true){
 if(!Number.isFinite(elevation(x,y)))return false
 for(const a of [-r,0,r])for(const b of [-r,0,r])if(elevation(x+a,y+b)===undefined)return false
 return !occupied||props.every(([,u,v,d])=>Math.hypot(u-x,v-y)>=d+r)
}
export const routes=[
 ['door','spawn','corner','alley','bend','yard','loading'],
 ['bend','staff'],['hydrantPass','door'],['spawn','street']
]
export function verify(){
 let samples=0
 for(const names of routes)for(let k=1;k<names.length;k++){
  const [x,y]=points[names[k-1]],[a,b]=points[names[k]]
  const steps=Math.ceil(Math.hypot(a-x,b-y)*32)
  for(let i=0;i<=steps;i++){
   let X=x+(a-x)*i/steps,Y=y+(b-y)*i/steps,Z=elevation(X,Y)
   let [u,v]=inverse(...project(X,Y),Z)
   if(!clear(X,Y)||Math.hypot(u-X,v-Y)>1e-8)throw Error('Blocked or projection error '+[X,Y])
   samples++
  }
 }
 if(clear(4,-2)||clear(9.32,-4.25)||elevation(2,2)!==-1||elevation(2,1.99)!==0)throw Error('Bounds')
 return {samples,routes:routes.length}
}

// Alternative from Props A01-02. Replace the historic footprint only for this check.
export function checkA01(){
 const old=props[1],initial=routes[0]
 try{
  props[1]=['A01-02',5.55,1.65,.20]
  points.via=[4.5,1];routes[0]=[...initial.slice(0,2),'via',...initial.slice(2)]
  const results=verify()
  const margin=(x,y)=>Math.hypot(x-5.55,y-1.65)-.20-.28
  const t=((5.55-4.5)*6+(1.65-1.5)*(-.5))/36.25
  const direct=margin(4.5+6*t,1.5-.5*t)
  const via=margin(5.55,1)
  if(direct>=0||via<=0)throw Error('A01 clearance changed')
  return {...results,direct,via,waypoint:[4.5,1]}
 }finally{props[1]=old;routes[0]=initial;delete points.via}
}
