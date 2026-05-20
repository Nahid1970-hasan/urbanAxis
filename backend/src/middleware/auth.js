import jwt from 'jsonwebtoken'

export function requireAuth(req, res, next) {
  const h = req.headers.authorization
  const m = h?.match(/^Bearer\s+(.+)$/i)
  if (!m) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
  try {
    const secret = process.env.JWT_SECRET
    if (!secret) {
      return res.status(500).json({ message: 'JWT_SECRET is not configured' })
    }
    req.user = jwt.verify(m[1], secret)
    next()
  } catch {
    return res.status(401).json({ message: 'Invalid token' })
  }
}
