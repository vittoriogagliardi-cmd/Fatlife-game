const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
// Keep native Canvas allocations bounded when checking every outfit.
if(process.argv.includes('--full')){
 const {execFileSync}=require('node:child_process')
 for(let batch=0;batch<9;batch++){
  const args=process.argv.slice(2).filter(arg=>arg!=='--full')
  execFileSync(process.execPath,['--expose-gc',__filename,...args,'--batch='+batch],{stdio:'inherit'})
 }
 console.log('Verified 576 HD selections and 18,432 street frames')
 process.exit(0)
}
const routes=process.argv.includes('--routes')
const batch=Number(process.argv.find(arg=>arg.startsWith('--batch='))?.split('=')[1]??-1)
const {createCanvas,Image:Native,Path2D,ImageData}=require('@napi-rs/canvas')
const dir='dist/',html=fs.readFileSync(dir+'index.html','utf8'),nodes={},records={}
function el(m={}){
 return Object.assign(m,{style:{},hidden:false,append(x){if(x.id)nodes[x.id]=x;if(x.width===320)this.face=x},insertBefore(){},appendChild(){},replaceChildren(){},remove(){},setAttribute(){},addEventListener(){},removeEventListener(){},classList:{add(){},remove(){},toggle(){}},getBoundingClientRect:()=>({width:960,height:540,left:0,top:0}),setPointerCapture(){}})
}
const document=el({body:el(),createElement(t){return t==='canvas'?el(createCanvas(300,150)):t==='img'?new Image():el()},getElementById(id){return nodes[id]??=id==='screen1'?el(createCanvas(960,540)):id==='streetHD'?el(createCanvas(1920,1080)):el()},querySelector(id){return this.getElementById(id.replace(/^#/,''))}})
function Image(){
 const i=el(new Native()),base=Object.getOwnPropertyDescriptor(Native.prototype,'src')
 if(!base)throw Error('image source')
 let src
 Object.defineProperty(i,'src',{get(){return src},set(s){
  src=s;const b=s.startsWith('data:')?Buffer.from(s.split(',')[1],'base64'):fs.readFileSync(dir+s.split('?')[0])
  base.set.call(i,b[0]==137?png(b):b)
 }})
 return i
}
const storage={getItem:k=>records[k]??null,setItem:(k,v)=>records[k]=v}
let testTime
const ctx=vm.createContext(el({console,performance:{now:()=>testTime??performance.now()},setTestTime:t=>testTime=t,batch,releaseMemory:()=>global.gc?.(),location:{search:process.argv[2]||''},innerHeight:540,innerWidth:960,navigator:{maxTouchPoints:5},requestAnimationFrame(){},cancelAnimationFrame(){},requestIdleCallback(){},getComputedStyle(){return {}},setTimeout,clearTimeout,document,Image,ImageData,Path2D,URL,URLSearchParams,localStorage:storage,sessionStorage:storage,Audio:class {play(){return Promise.resolve()}pause(){}},devicePixelRatio:1,assert,dumpPNG(){}}))
ctx.HTMLCanvasElement=createCanvas(1,1).constructor;ctx.HTMLImageElement=Native;ctx.window=ctx;ctx.screen={}
const run=(s,file='verify')=>vm.runInContext(s,ctx,{filename:file})
ctx.dafIntro={fail(e){console.error(e.stack.slice(0,1700));process.exit(1)},loaded(start){start()
if(routes)run(fs.readFileSync(__dirname+'/../../environment/check-routes.js','utf8'))
else if(html.includes('clothing/play08.js?'))run(fs.readFileSync(__dirname+'/steps-087.js','utf8'))
else run(fs.readFileSync(__dirname+'/steps.js','utf8'))}}
for(let [,path,body] of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
 if(body.includes('const dafIntro')||body.includes('let audio,track')){new vm.Script(body);continue}
 let s=path?fs.readFileSync(dir+path.split('?')[0],'utf8'):body
 // Expose the private geometry only in this test's in-memory copy.
 if(routes&&!path)s=s.replace('return { start,render,move,target,buttons,key,sources:',
   'return { sites,solids,clear,trials08,piazze,try08,reverse08,review,start,render,move,target,buttons,key,sources:')
 run(s,path||'play08.html')
}
function png(b){const out=[b.subarray(0,8)];for(let i=8;i<b.length;){let len=b.readUInt32BE(i)+12;if(['IHDR','IDAT','IEND'].includes(b.toString('ascii',i+4,i+8)))out.push(b.subarray(i,i+len));i+=len}return Buffer.concat(out)}
