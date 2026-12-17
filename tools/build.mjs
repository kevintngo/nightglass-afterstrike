import './pack.mjs'
import './export-markers.mjs'
import { readFileSync, writeFileSync } from 'node:fs'
import { rolldown } from 'rolldown'

const load = (path) => readFileSync(path, 'utf8')
const bundle = await rolldown({ input: 'source/viewer.mjs' })
const { output } = await bundle.generate({ format: 'iife', minify: true })
await bundle.close()

const licenses = ['LICENSE', 'docs/Three-LICENSE.txt'].map(load).join('\n')
const html = load('source/template.html')
  .replace('</style>', () => load('source/style.css') + '</style>')
  .replace('</template>', () => licenses + '</template>')
  .replace('</script>', () => output[0].code.replaceAll('</script', '<\\/script') + '</script>')
writeFileSync('dist/index.html', html)
console.log('dist/index.html', Buffer.byteLength(html), 'bytes')
