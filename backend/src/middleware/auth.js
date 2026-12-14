import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'campuspulse-local-dev-secret-change-in-prod';

export async function hashPassword(plainPassword) {
  return bcrypt.hash(String(plainPassword), 10);
}

export async function verifyPassword(plainPassword, passwordHash) {
  return bcrypt.compare(String(plainPassword), String(passwordHash));
}

export function signStaffToken(user) {
  return jwt.sign(
    { sub: user.email, name: user.name, role: user.role || 'ADMIN' },
    JWT_SECRET,
    { expiresIn: '12h' }
  );
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token) {
    res.status(401).json({ error: 'Missing Bearer token' });
    return;
  }
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}
