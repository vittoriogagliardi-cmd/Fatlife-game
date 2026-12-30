// Independent review entry point. The game itself has no inspection controls.
const screens=[
 ['mappa','Mappa'],['percorsi','Vicoli e cortili'],['strade','Strade e retri'],
 ['fronti','Fronti e corti'],['npc','NPC'],['negozio','Big Sal’s · Negozio'],
 ['strada','Strada e minimappa'],['borsone','Borsone'],['spray','Spray estratto'],
 ['tappini','Tappini'],['walkman','Walkman'],['cassette','Cassette'],
 ['blackbook','Blackbook'],['serranda','Serranda']
]
function openScreen(id){
 suspendControls()
 if(stamp)endPhoto(false)
 photoTarget=null;historyInk=[];currentBag=null;keys={}
 viewMenu=routeMenu=peoplePage=false;edgePage=quick=true;lastHUD=null
 notice85=msg=displayNote='';noteEnds=expiry85=0
 radio.open=radio.eject=false;radio.side=1;radio.until=0
 Object.assign(pouch,{x:119,y:390,open:false,caps:false})
 data.tool='none';shutter=practice=false
 go('pilot');front();active=true
 if(['mappa','percorsi','strade','fronti','npc'].includes(id)){
  mapToggle()
  routeMenu=id==='percorsi';viewMenu=['strade','fronti','npc'].includes(id)
  edgePage=id==='strade';peoplePage=id==='npc'
 }else if(id==='negozio')shop85=true
 else if(id==='blackbook'||id==='serranda'){
  if(id==='serranda'){h.x=4.55;h.y=-9.6;center()}
  preparePaint(id==='blackbook'?'book':'spray')
 }else if(id!=='strada'){
  pouch.open=true;pouch.caps=id==='tappini'
  if(id==='spray')data.tool='spray'
  if(id==='walkman'||id==='cassette'){radio.open=true;radio.eject=id==='cassette'}
 }
 invalidate();refit()
}
function mountReview(items){
 const nav=document.getElementById('review'),pick=nav.querySelector('select')
 let index=0
 function choose(i){
  index=(i+items.length)%items.length
  pick.selectedIndex=index
  const id=items[index][0]
  scene04.openScreen(id)
  try{history.replaceState(null,'','#'+id)}catch{}
 }
 function current(){choose(Math.max(0,items.findIndex(([id])=>id===location.hash.slice(1))))}
 pick.onchange=()=>choose(pick.selectedIndex)
 nav.querySelector('#prev').onclick=()=>choose(index-1)
 nav.querySelector('#next').onclick=()=>choose(index+1)
 nav.querySelector('#reset').onclick=()=>choose(index)
 nav.addEventListener('keydown',e=>e.stopPropagation())
 window.addEventListener('hashchange',current)
 current()
}
module.exports=function review(html){
 function edit(a,b){if(!html.includes(a))throw Error('Missing review anchor '+a);html=html.replace(a,()=>b)}
 const num=i=>String(i+1).padStart(2,'0')
 const options=screens.map(([id,label],i)=>'<option value="'+id+'">'+num(i)+' · '+label+'</option>').join('')
 const rail=`<style>
 #review{position:fixed;inset:auto 0 0;z-index:6;display:flex;align-items:center;justify-content:center;gap:8px;padding:8px max(8px,env(safe-area-inset-right)) calc(8px + env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left));background:#15121f;border-top:1px solid #393241}
 #review>*{font:700 16px var(--fl-system-font);text-decoration:none;color:#f6e5c4;border:0;border-radius:4px;cursor:pointer;background:#30293a;min-width:44px;height:44px;display:grid;place-items:center;touch-action:manipulation}
 #review select{display:block;min-width:0;width:255px;padding:0 12px;color:#191321;background:#ffac73}
 #review button{font-size:26px}#review a{padding:0 13px}
 #review button:active,#review a:active{background:#55445d}
 @media(max-width:520px){#review{gap:4px}#review select{padding:0 3px}#review a{padding:0 6px;font-size:14px}}
 #boot{font:700 18px var(--fl-system-font);background:#100c1e}
 </style>
 <nav id="review" aria-label="Schermate di Fat Life">
 <button id="prev" aria-label="Precedente">‹</button>
 <select aria-label="Scegli schermata">${options}</select>
 <button id="next" aria-label="Successiva">›</button>
 <button id="reset" aria-label="Riapri schermata" title="Riapri schermata">↻</button>
 <a href="./">Gioca</a></nav>
 <div id="boot" role="status">FAT LIFE · Caricamento…</div>
 <script>const dafIntro={loaded(fn){fn();mountReview(${JSON.stringify(screens)})},fail(){const b=document.getElementById('boot');if(b){b.textContent='Caricamento interrotto · Tocca per riprovare';b.onclick=()=>location.reload()}}}
 ${mountReview.toString()}</script>\n`
 const i=html.indexOf('<div id="boot">'),j=html.indexOf('<aside hidden>')
 if(i<0||j<i)throw Error('Missing splash')
 html=html.slice(0,i)+rail+html.slice(j)
 edit('PLAY 08.3 · LCD 01','Interfaccia · LCD 01')
 edit('height=h-pad(\'Top\')-pad(\'Bottom\')',"height=Math.max(1,h-pad('Top')-document.getElementById('review').offsetHeight)")
 edit('rotated=portrait&&landscapePlay','rotated=false')
 edit('hint.hidden=!portrait||landscapePlay','hint.hidden=true')
 edit(' return { start,render,move,target,buttons,key,',openScreen.toString()+'\n return { openScreen,start,render,move,target,buttons,key,')
 // Never read or save a player's game in review mode.
 edit('let saved=JSON.parse(localStorage.getItem(isoKey))','let saved=null')
 edit('function remember85(){','function remember85(){return;')
 html=html.replaceAll('fatlife.lcd01.','fatlife.review.').replaceAll('fatlife.test.lcd01','fatlife.test.review')
 return html
}
