import { mkdirSync, writeFileSync } from 'node:fs'
import { catalog, seconds } from '../source/fx/catalog.mjs'
const attacks = catalog.map(({ id, title, hits }) => ({
  id,
  title,
  contacts: hits.map(({ at, x, z, radius, kind }, i) => ({
    frame: Math.round(at * 24),
    seconds: at,
    kind,
    position: [x, 0, z],
    radius,
    final: i === hits.length - 1
  }))
}))
mkdirSync('dist', { recursive: true })
writeFileSync(
  'dist/contacts.json',
  JSON.stringify({ upAxis: 'Y', space: 'attack-local', frameRate: 24, seconds, attacks }, null, 2) + '\n'
)
