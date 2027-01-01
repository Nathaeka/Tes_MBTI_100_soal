// Assisted-by: Antigravity:gemini-4-neon (2026-12-31)
import crypto from 'node:crypto';

const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

function getAdminConfig() {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';
  const secret = process.env.ADMIN_SESSION_SECRET || '';

  if (!email || !password || !secret) {
    throw new Error(
      'Admin auth environment variables (ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_SESSION_SECRET) must be configured.'
    );
  }
  return { email, password, secret };
}

function safeStringEqual(a, b) {
  const bufA = Buffer.from(String(a), 'utf8');
  const bufB = Buffer.from(String(b), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(inputEmail, inputPassword) {
  const { email, password } = getAdminConfig();
  const normalizedInput = String(inputEmail || '').trim().toLowerCase();
  const emailMatches = safeStringEqual(normalizedInput, email);
  const passwordMatches = safeStringEqual(String(inputPassword || ''), password);
  return emailMatches && passwordMatches;
}

export function createAdminToken(adminEmail) {
  const { secret } = getAdminConfig();
  const expiresAt = Date.now() + TOKEN_TTL_MS;
  const payload = Buffer.from(
    JSON.stringify({ email: String(adminEmail).trim().toLowerCase(), exp: expiresAt }),
    'utf8'
  ).toString('base64url');
  const signature = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return {
    token: `${payload}.${signature}`,
    expiresAt: new Date(expiresAt).toISOString()
  };
}

export function verifyAdminToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const { secret } = getAdminConfig();
  const [payloadB64, providedSig] = parts;
  const expectedSig = crypto.createHmac('sha256', secret).update(payloadB64).digest('base64url');

  if (!safeStringEqual(providedSig, expectedSig)) return null;

  try {
    const decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!decoded || typeof decoded.exp !== 'number' || decoded.exp <= Date.now()) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export function requireAdminAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const session = verifyAdminToken(token);
    if (!session) {
      return res.status(401).json({ error: 'Unauthorized: invalid or expired admin session.' });
    }
    req.admin = session;
    return next();
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Admin auth configuration error.' });
  }
}
