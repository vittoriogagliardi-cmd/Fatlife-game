// Play 05D uses relative URLs for the HD facades. Keep these next to the HTML.
// The original 44 × 44 assembler lives in build-iso.mjs.
import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs'

const source = new URL('./play05d.html', import.meta.url)
const output = new URL('./dist/', import.meta.url)
const html = readFileSync(source, 'utf8')
const manifest = html.match(/^const wallData=(\[.*\]);?$/m)
if (!manifest) throw new Error('Play 05D: wallData assente')

const tags = JSON.parse(manifest[1]).map(layer => layer.tag)
if (!tags.length || new Set(tags).size !== tags.length) {
  throw new Error('Play 05D: elenco facciate vuoto o duplicato')
}

// Validate every dependency before writing to dist.
const paths = tags.map(tag => {
  if (typeof tag !== 'string' || !/^v\d+--?\d+$/.test(tag)) {
    throw new Error('Play 05D: identificatore facciata non valido')
  }
  const path = 'play05b/' + tag + '.webp'
  const stat = statSync(new URL(path, source))
  if (!stat.isFile() || !stat.size) throw new Error('Facciata non valida: ' + path)
  return path
})

mkdirSync(new URL('play05b/', output), { recursive: true })
for (const path of paths) {
  copyFileSync(new URL(path, source), new URL(path, output))
}
copyFileSync(source, new URL('index.html', output))
console.log('Play 05D · dist/index.html ·', paths.length, 'facciate HD')
