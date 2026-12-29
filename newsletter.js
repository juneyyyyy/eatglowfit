import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { env } from 'node:process'

export function newsletter(directory = env.NEWSLETTER_DIR || '.private') {
  let insert
  return async (req, res, next) => {
    if (req.url.startsWith('/.private/')) return res.writeHead(404).end()
    if (req.url !== '/api/newsletter') return next()
    res.setHeader('Content-Type', 'application/json')
    function finish(status) {
      res.writeHead(status)
      res.end(JSON.stringify({ subscribed: status === 200 }))
    }
    if (req.method !== 'POST') return finish(405)
    if (req.headers['content-type']?.split(';')[0] !== 'application/json') return finish(415)
    let email
    try {
      let body = ''
      req.setEncoding('utf8')
      for await (const chunk of req) {
        body += chunk
        if (body.length > 1024) return finish(413)
      }
      email = JSON.parse(body).email.trim().toLowerCase()
      if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return finish(400)
    } catch {
      return finish(400)
    }
    try {
      if (!insert) {
        mkdirSync(directory, { recursive: true, mode: 0o700 })
        const db = new DatabaseSync(join(directory, 'newsletter.sqlite'))
        db.exec('CREATE TABLE IF NOT EXISTS subscribers (email TEXT PRIMARY KEY, joined_at TEXT DEFAULT CURRENT_TIMESTAMP)')
        insert = db.prepare('INSERT OR IGNORE INTO subscribers(email) VALUES (?)')
      }
      insert.run(email)
      finish(200)
    } catch {
      finish(503)
    }
  }
}
