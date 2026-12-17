import { synth } from '../source/fx/synth.mjs'
import { catalog } from '../source/fx/catalog.mjs'
import { mkdirSync, writeFileSync } from 'node:fs'
mkdirSync('dist/sounds', { recursive: true })
const rate = 48000
for (const spec of catalog) {
  const start = Date.now()
  const [left, right] = synth(spec, rate)
  const bytes = 4 * left.length,
    buf = Buffer.alloc(44 + bytes)
  buf.write('RIFF')
  buf.writeUInt32LE(bytes + 36, 4)
  buf.write('WAVEfmt ', 8)
  buf.writeUInt32LE(16, 16)
  buf.writeUInt16LE(1, 20)
  buf.writeUInt16LE(2, 22)
  buf.writeUInt32LE(rate, 24)
  buf.writeUInt32LE(rate * 4, 28)
  buf.writeUInt16LE(4, 32)
  buf.writeUInt16LE(16, 34)
  buf.write('data', 36)
  buf.writeUInt32LE(bytes, 40)
  for (let i = 0; i < left.length; i++) {
    buf.writeInt16LE(Math.round(left[i] * 32767), 44 + 4 * i)
    buf.writeInt16LE(Math.round(right[i] * 32767), 46 + 4 * i)
  }
  writeFileSync('dist/sounds/' + spec.id + '.wav', buf)
  console.log(spec.id, Date.now() - start, 'ms')
}
