import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { initSchema, seedAdmin } from './db.js'
import authRouter from './routes/auth.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const app = express()
const PORT = Number(process.env.PORT) || 8000
const HOST = process.env.HOST ?? '127.0.0.1'

const origins = (process.env.FRONTEND_ORIGIN ?? '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)

app.use(
  cors({
    origin: origins.length ? origins : true,
    credentials: true,
  }),
)
app.use(express.json())

app.get('/', (_req, res) => {
  res.json({
    ok: true,
    service: 'urbanaxis-api',
    health: '/api/health',
  })
})

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    uptime: process.uptime(),
    baseUrl: process.env.PUBLIC_BASE_URL ?? null,
  })
})

app.use('/api/auth', authRouter)

async function bootstrap() {
  const envPath = path.join(__dirname, '..', '.env')
  try {
    await initSchema()
    await seedAdmin()
  } catch (err) {
    console.error('Database bootstrap failed:', err.message)
    console.error('Check MySQL is running and MYSQL_* in backend/.env (see backend/.env.example).')
    console.error('Expected env file:', envPath)
    process.exitCode = 1
    return
  }

  app.listen(PORT, HOST, () => {
    const publicUrl = process.env.PUBLIC_BASE_URL || `http://${HOST}:${PORT}`
    console.log(`UrbanAxis API listening ${HOST}:${PORT}`)
    console.log(`Public base URL: ${publicUrl}`)
    console.log(`CORS origins: ${origins.length ? origins.join(', ') : '(allow all)'}`)
  })
}

bootstrap()
