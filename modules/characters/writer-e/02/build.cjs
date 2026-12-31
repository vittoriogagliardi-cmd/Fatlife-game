// Run from the repository root with Node 18+. This is a separate Pages entry point.
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path')
const src=fs.readFileSync('play08.html','utf8').replace(/\r\n/g,'\n')
if(crypto.createHash('sha256').update(src).digest('hex')!=='74f930e7bcd749666823159d8b6990bfbf0c2379b53fd151cf9eed5d218b3470')
 throw Error('Rebase the selected Play 08.6 scene ranges before rebuilding the Writer E trial.')
const range=(a,b)=>src.split('\n').slice(a-1,b).join('\n')
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8')
const world=[
 range(1741,1929),range(2015,2228),range(2230,2230),range(2325,2325),
 range(2337,2346),'resetWriter()\n}',
 range(2380,2652).replace('const density=portable?.75:1','const density=1'),
 'function markOnWall(){}',range(2669,3116).replace('bounds(hx,hy,28*k,59*k,9*k)','bounds(hx,hy,88,215,36)'),range(3122,3138),range(3276,3282),
 read('test.js')
].join('\n')
const html=[
 range(1,18).replace(/<title>.*?<\/title>/,'<title>FAT LIFE · Writer E · Prova 02</title>'),
 read('hud.html'),range(230,239),'<script>',
 range(251,251),"const cv=document.getElementById('screen1'),g=cv.getContext('2d')",range(590,607),world,'</script></html>'
].join('\n')
new Function(html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>')))
if(/localStorage|sessionStorage|play08\.base|electric-yard/.test(html)) throw Error('Test must be isolated')
fs.writeFileSync('play-writer-e-02.html',html)
