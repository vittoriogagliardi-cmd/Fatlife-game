// Play 08. Keep the same relative URLs as the approved Pages build.
// The historical ISO assembler stays in build-iso.mjs.
import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs'

const source = new URL('./play08.html', import.meta.url)
const output = new URL('./dist/', import.meta.url)
const html = readFileSync(source, 'utf8')
const scripts = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(m => m[1].split('?')[0])
const required = ['art0', 'art1', 'art2', 'walls', 'bases'].map(name => 'play08/' + name + '.js')
const castRoot = 'modules/characters/static100/'
required.push(castRoot + 'residents.js')
const propRoot = 'modules/props/v3/'
required.push(...['quartiere.js', 'margini.js', 'props.js'].map(file => propRoot + file))
const propImages = ['arredi.webp', 'volumi.webp', 'resti.webp', 'suolo.webp', 'erbe.png'].map(file => propRoot + file)
const clothingRoot='modules/characters/clothing/'
required.push(...[
  'writer-00/wardrobe','writer-00/inventory','camerino-06g/portrait',
  'rivet-01/art','military-m65/art','play08'
].map(n=>clothingRoot+n+'.js'))
required.push('modules/ui/spray24/reserve.js','modules/ui/spray24/counter.js')
required.push('modules/environment/bigsal-spot01/spot.js','modules/environment/rivera-spot02/spot.js','modules/environment/nino-spot03/spot.js','modules/environment/freight-spot04/spot.js','modules/environment/ramos-spot05/spot.js','modules/environment/school-spot06/spot.js','modules/environment/clothing-spot07/spot.js','modules/environment/rosa-spot08/spot.js','modules/environment/handball-spot09/spot.js','modules/environment/cypress-spot10/spot.js','modules/environment/bakery-spot11/spot.js','modules/environment/keys-spot12/spot.js','modules/environment/plumbing-spot13/spot.js','modules/environment/loading-spot14/spot.js','modules/environment/boiler-spot15/spot.js','modules/environment/willow-spot16/spot.js','modules/environment/leon-spot17/spot.js','modules/environment/sound-spot18/spot.js','modules/environment/van-spot19/spot.js')
const closedBags=['sport','workwear','military'].map(name=>'modules/ui/bags/'+name+'.png')
for(const path of closedBags)if(!html.includes(path))throw Error('Play 08: borsone assente '+path)
const wardrobe=[
  'modules/characters/writer-e/02/poses.webp',
  ...['room','bag0','bag1','bag2','bag3','bag4','bag5','writer-00/room'].map(n=>clothingRoot+n+'.webp'),
  ...['camerino-06g/book','camerino-06g/parts','rivet-01/street','rivet-01/hd','rivet-01/tabs',
      'military-m65/street','military-m65/hd','military-m65/tabs'].map(n=>clothingRoot+n+'.png')
]
const fitting=readFileSync(new URL(clothingRoot+'play08.js',source),'utf8')
if (!fitting.includes('fatlife.play08.wardrobe.v1') || /__[A-Z]+__/.test(fitting) ||
    !html.includes('clothing.restore(saved)') || !html.includes('clothing.up(e)') ||
    html.includes('flCloset') || !html.includes('PLAY 08.34')) throw Error('Play 08.34: verificare integrazione 06G')
for(const [,body] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(body)
if (scripts.length !== required.length || !required.every((path, i) => scripts[i] === path)) {
  throw new Error('Play 08: controllare gli script e il loro ordine in play08.html')
}

// Read the JSON data without executing the browser script.
const walls = readFileSync(new URL('play08/walls.js', source), 'utf8')
const match = walls.match(/^\s*const\s+fl08Walls\s*=\s*(\[[\s\S]*\])\s*;?\s*$/)
if (!match) throw new Error('Play 08: fl08Walls assente')
const layers = JSON.parse(match[1])
if (!Array.isArray(layers) || layers.length !== 26 || new Set(layers.map(l => l.tag)).size !== layers.length) {
  throw new Error('Play 08: attesi 26 livelli HD distinti')
}

// Match loadFacade in play08.html. Cypress Court includes the valid tag v2--1.
const images = layers.map(({ tag, phase, rd }) => {
  const folder = phase === 8 ? 'play08' : phase === 7 ? 'play07' : rd ? 'play06' : null
  if (!folder || (phase != null && ![6, 7, 8].includes(phase)) ||
      typeof tag !== 'string' || !/^v\d+--?\d+$/.test(tag)) {
    throw new Error('Play 08: livello HD non valido ' + tag)
  }
  return folder + '/' + tag + '.webp'
})

// Validate the full dependency set before changing an existing dist.
const residents = readFileSync(new URL(castRoot + 'residents.js', source), 'utf8')
const ids = [...residents.matchAll(/\["(S\d{3})",/g)].map(m => m[1].split('?')[0]).sort()
const views = [...residents.matchAll(/"id":"N(\d{2})","site":(\d+),/g)]
if (ids.length !== 100 || ids.some((id, i) => id !== 'S' + String(i + 1).padStart(3, '0')) ||
    views.length !== 10 || views.some(([, id, site], i) => Number(id) !== i + 1 || Number(site) !== i)) {
  throw new Error('Play 08.34: verificare gli NPC S001–S100 e le viste N01–N10')
}
const introRoot = 'modules/ui/uncle-daf/'
const intro = readFileSync(new URL(introRoot + 'splash.html', source), 'utf8')
const introAssets = ['haven.webp','title0.webp','title1.webp','title2.webp','start.png','train.webp','electric-yard.wav']
if (!html.includes(intro.trim()) || !html.includes('dafIntro.loaded(start85)') ||
    !introAssets.every(file => intro.includes("'"+file+"'"))) {
  throw new Error('Play 08.34: verificare Skyline 02 e Electric Yard')
}
const squares = ['metro','ice','news','phone','van','piragua','hotdog','fruit','photo','cargo','extras'].map(n=>'play084/'+n+'.webp')
const lcdCase = 'modules/ui/lcd01/case.png'
if (!html.includes("shell.src='"+lcdCase+"'") || !html.includes("const syncLCD=mountLCD()")) {
  throw Error('Play 08.34: controllare scocca e avvio della minimappa')
}
const paths = ['modules/environment/van-spot19/side.webp',...[...'ab'].map(n=>'modules/environment/sound-spot18/'+n+'.webp'),...[...'ab'].map(n=>'modules/environment/leon-spot17/'+n+'.webp'),...[...'abc'].map(n=>'modules/environment/willow-spot16/'+n+'.webp'),...[...'ab'].map(n=>'modules/environment/boiler-spot15/'+n+'.webp'),...[...'abc'].map(n=>'modules/environment/loading-spot14/'+n+'.webp'),...[...'ab'].map(n=>'modules/environment/plumbing-spot13/'+n+'.webp'),...[...'ab'].map(n=>'modules/environment/keys-spot12/'+n+'.webp'),...[...'abcd'].map(n=>'modules/environment/bakery-spot11/'+n+'.webp'),...[...'abcdef'].map(n=>'modules/environment/cypress-spot10/'+n+'.webp'),'modules/environment/handball-spot09/wall.webp',...[...'abcd'].map(n=>'modules/environment/rosa-spot08/'+n+'.webp'),'modules/environment/clothing-spot07/wall.webp',...[...'abcd'].map(n=>'modules/environment/school-spot06/'+n+'.webp'),...[...'abc'].map(n=>'modules/environment/ramos-spot05/'+n+'.webp'),...[...'abcdef'].map(n=>'modules/environment/freight-spot04/'+n+'.webp'),'modules/environment/nino-spot03/wall.webp','modules/environment/rivera-spot02/wall.webp','modules/environment/bigsal-spot01/wall.webp','modules/ui/marker/master.png',...['front','top','sal','stand'].map(n=>'modules/ui/spray24/'+n+'.png'),...closedBags, ...wardrobe, lcdCase, ...squares, ...scripts, ...images, ...propImages, castRoot + 'residents.webp', ...introAssets.map(name=>introRoot+'skyline/'+name)]
for (const path of paths) {
  const stat = statSync(new URL(path, source))
  if (!stat.isFile() || !stat.size) throw new Error('Play 08: risorsa non valida ' + path)
}
for (const path of paths) {
  const target = new URL(path, output)
  mkdirSync(new URL('.', target), { recursive: true })
  copyFileSync(new URL(path, source), target)
}
copyFileSync(source, new URL('index.html', output))
console.log('Play 08.34 · dist/index.html ·', scripts.length, 'script ·', images.length, 'livelli HD ·', propImages.length, 'immagini Props V3 · 1 atlante NPC · 11 immagini piazzali · minimappa LCD · Skyline 02 + Electric Yard · Camerino 06G · 3 look · 17 risorse guardaroba · 3 borsoni frontali · 24 spray · otto posti · un marker · Big Sal’s 06 · consumo per tappino · Spot 01 Big Sal · Spot 02 Rivera · Spot 03 Nino’s A/B/C e Tutta · Spot 04 Freight Yard A–F · Spot 05 Ramos Auto A–C · Spot 06 Public School A–D · Spot 07 Clothing A/B e Tutta · Spot 08 Rosa’s A–D · Spot 09 Handball & Hoops A/B/C e Tutta · Spot 10 Cypress Court A–F · Spot 11 Mott Haven Bakery A–D · Spot 12 Keys A/B · Spot 13 Bronx Plumbing Supply A/B · Spot 14 Big Sal’s Loading Yard A/B/C · Spot 15 Rosa’s Boiler Room A/B · Spot 16 Willow Playground A/B/C · Spot 17 Leon’s Barber Shop A/B · Spot 18 Sound City Records A/B · Spot 19 Furgone di Ramos A/B e Tutta')
