// Prova di distribuzione. Nessun import nel gioco.
// Coordinate in celle relative al bordo stradale del lotto, X verso destra.
// Un punto indica un'attività sul posto. Più punti descrivono un passaggio.
// Le soste valgono per la scena e non limitano la locomozione dell'attore.
// La pattuglia passa fra Big Sal e il cordolo, poi dietro il writer.
// La curva lascia spazio ai tre arredi in prova e all'idrante.
export const patrolY = x => .54 + .965 * Math.exp(-((x - 1.67) ** 2) / .75)
const patrol = Array.from({length: 57}, (_, i) => {
  const x = i / 8 - 2.5
  return [x, patrolY(x)]
})
patrol.push([11.6, patrolY(11.6)])

export const encounters = {
  Hardware: {
    'Big Sal': [[1.74,.48]], Frank: [[6.72,1.54]],
    Denise: patrol,
    Hector: [[11.4,-3.6]], Ana: [[14.8,.53]], Sam: [[-.9,-6.2]]
  },
  Grocery: {
    Rivera: [[13.4,.58]], Rosa: [[8.33,.53]], Andy: [[6.92,-3.65]],
    Marta: [[17.1,1.62],[.25,1.62]], Lou: [[18.55,-4.4]]
  },
  Corte: {
    Eddie: [[7.84,-5.27]], Alma: [[10.85,-3.65]], Edna: [[-.7,-1.7]],
    Dora: [[16.7,-8],[16.7,-.45]], Brooks: [[-.55,1.2],[15.4,1.2]]
  },
  Basket: {
    Leon: [[6.85,-6.4]], Dre: [[10.25,-8.25]], Dee: [[14.9,-1.2],[14.9,-4.6]]
  },
  Playground: {
    Ben: [[3.5,-1.05]], Mae: [[5.15,-.84]], Nell: [[10.7,-9.15]],
    Kim: [[10.75,-4.25]], Joey: [[.55,1.3],[15.5,1.3]], Skip: [[8.45,-3.65]]
  },
  Lavanderia: {
    Gloria: [[10.8,-7.2],[10.8,1.44],[2.6,1.44]], Ruth: [[5.08,.5]],
    Flo: [[8.44,.55]], Jean: [[16.85,1.56]]
  },
  Dischi: {
    Keisha: [[6.35,.47]], Cal: [[9.75,-12.1]], Otis: [[11.55,.47]],
    Rico: [[-.85,1.69],[13.2,1.69]], Flash: [[-1.25,-8.32]],
    Lola: [[15.8,.42]], Ray: [[17.92,1.48]], Kelly: [[-.75,-4]], Sol: [[1.75,.52]]
  },
  Officina: {
    Luis: [[5.57,-6.35]], Tom: [[10.76,-4.66],[12.72,-4.66]], Lee: [[9.25,-3.27]]
  },
  Scuola: {
    Inez: [[6.3,-6.1]], Pepe: [[9.72,-.55]], Milly: [[11.86,-5.65]],
    Max: [[12.15,-3.14],[15.9,-3.14]]
  },
  Magazzini: {
    Nico: [[6.82,.64]], Walt: [[17.65,1.42],[9.39,1.42],[9.39,-4.31]],
    June: [[12.64,-3.6]], Vic: [[11.15,-6.68]], Ortiz: [[14,-2.14]]
  }
}

// Usa i nomi e gli ID del cast presente nel modulo, senza duplicare gli sprite.
export function layout(district, cast) {
  const anchors = new Map(district.centers.map(({name}, i) =>
    [name, district.items.find(o => o.B === i && o.type === 'yard')]))
  const used = new Set()
  const plan = cast.map(({name, id, block}) => {
    const lot = anchors.get(block), points = encounters[block]?.[name]
    if (!lot || !points?.length || used.has(name)) throw Error('Verificare ' + name)
    used.add(name)
    return {id, name, block, path: points.map(([x, y]) => [lot.x + x, lot.y + lot.d + y])}
  })
  const total = Object.values(encounters).reduce((n, group) => n + Object.keys(group).length, 0)
  if (used.size !== total) throw Error('Cast incompleto')
  return plan
}

// Verifica geometrica a prescindere dai tempi di partenza. I raggi degli
// arredi sono indicativi e non alterano il sistema di collisioni condiviso.
export function verify(district, cast) {
  const actors = layout(district, cast)
  const blocks = new Set(actors.map(a => a.block))
  if (blocks.size !== district.centers.length || new Set(actors.map(a => a.id)).size !== actors.length)
    throw Error('Controllare isolati e identità')
  const shop = district.shop
  const fixtures = [[.58,1.65,.29],[2.75,1.66,.29],[5.55,1.65,.20],[7.44,1.76,.14]]
  const samples = []
  for (const {name, block, path} of actors) {
    const points = [path[0]]
    for (let i=1; i<path.length; i++) {
      const [x,y] = path[i-1], dx = path[i][0]-x, dy = path[i][1]-y
      const n = Math.ceil(32 * Math.hypot(dx,dy))
      for (let j=1; j<=n; j++) points.push([x+dx*j/n,y+dy*j/n])
    }
    for (const [x,y] of points) {
      const near = ([u,v], r) => Math.hypot(x-u,y-v)<r
      if (!district.canStand(x,y) || district.elevation(x,y)!==0) throw Error('Terreno · '+name)
      if (near(district.spawn,.85) || (path.length===1 && near(shop,.85))) throw Error('Ingresso · '+name)
      if (block==='Hardware' && fixtures.some(([a,b,r]) => near([shop[0]-4.5+a,b],.28+r)))
        throw Error('Arredo · '+name)
      if (samples.some(([u,v])=>near([u,v],.78))) throw Error('Percorso · '+name)
    }
    for (const [x,y] of points) samples.push([x,y])
  }
  return {blocks:blocks.size, actors:actors.length, paths:actors.filter(a=>a.path.length>1).length,
    samples:samples.length}
}
