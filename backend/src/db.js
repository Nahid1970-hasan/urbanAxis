import bcrypt from 'bcryptjs'
import mysql from 'mysql2/promise'

let pool

export function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.MYSQL_HOST || '127.0.0.1',
      port: Number(process.env.MYSQL_PORT) || 3306,
      user: process.env.MYSQL_USER || 'root',
      password: process.env.MYSQL_PASSWORD ?? '',
      database: process.env.MYSQL_DATABASE || 'urbanx',
      waitForConnections: true,
      connectionLimit: 10,
    })
  }
  return pool
}

export async function initSchema() {
  const p = getPool()
  await p.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(64) NOT NULL UNIQUE,
      email VARCHAR(255) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role ENUM('admin','user') NOT NULL DEFAULT 'user',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `)
}

export async function seedAdmin() {
  const p = getPool()
  const username = process.env.SEED_ADMIN_USERNAME || 'admin'
  const email = process.env.SEED_ADMIN_EMAIL || 'admin@example.com'
  const password = process.env.SEED_ADMIN_PASSWORD || 'admin123'
  const [[existing]] = await p.query(
    'SELECT id FROM users WHERE username = ? LIMIT 1',
    [username],
  )
  if (existing) return
  const hash = await bcrypt.hash(password, 10)
  await p.query(
    'INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)',
    [username, email, hash, 'admin'],
  )
  console.log(`Seeded admin user "${username}" (${email})`)
}

export async function findUserByUsername(username) {
  const p = getPool()
  const [rows] = await p.query(
    'SELECT id, username, email, password_hash, role FROM users WHERE username = ? LIMIT 1',
    [username],
  )
  return rows[0] ?? null
}
