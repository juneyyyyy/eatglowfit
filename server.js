import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { env } from 'node:process'
import { newsletter } from './newsletter.js'

const subscribe = newsletter()
const types = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' }

createServer((req, res) => subscribe(req, res, async () => {
  const path = req.url.split('?')[0].replace(/\/+$/, '')
  const file = path === '' ? '/index.html' : extname(path) ? path : path + '/index.html'
  if (!/^\/(?:[\w-]+\/)*[\w.-]+$/.test(file) || !types[extname(file)]) {
    res.writeHead(404).end()
    return
  }
  try {
    const data = await readFile('dist' + file)
    res.writeHead(200, { 'Content-Type': types[extname(file)], 'X-Content-Type-Options': 'nosniff' })
    res.end(data)
  } catch {
    res.writeHead(404).end()
  }
})).listen(Number(env.PORT || 3000))
