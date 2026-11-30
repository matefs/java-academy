import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import { readFile } from 'node:fs/promises'
import { createApp } from './app.js'
const app = await createApp()
const bridge = await readFile(new URL('../dist/runner.jar', import.meta.url))
app.get('/runner.jar', c => {
  const range = c.req.header('range')
  const headers = { 'Content-Type': 'application/java-archive', 'Accept-Ranges': 'bytes' }
  if (!range) return c.body(bridge, 200, { ...headers, 'Content-Length': String(bridge.length) })
  const match = /^bytes=(\d+)-(\d*)$/.exec(range)
  if (!match) return c.body(null, 416, { 'Content-Range': `bytes */${bridge.length}` })
  const start = Number(match[1]), end = match[2] ? Math.min(Number(match[2]), bridge.length - 1) : bridge.length - 1
  if (start >= bridge.length || start > end) return c.body(null, 416, { 'Content-Range': `bytes */${bridge.length}` })
  return c.body(bridge.subarray(start, end + 1), 206, { ...headers, 'Content-Length': String(end - start + 1), 'Content-Range': `bytes ${start}-${end}/${bridge.length}` })
})
app.use('/*', serveStatic({ root: './dist' }))
app.notFound(c => c.req.path.startsWith('/api/') ? c.json({ error: 'Rota não encontrada' }, 404) : c.text('Não encontrado', 404))
serve({ fetch: app.fetch, hostname: '127.0.0.1', port: Number(process.env.PORT || 3000) }, info => console.log(`Java Academy: http://127.0.0.1:${info.port}`))
