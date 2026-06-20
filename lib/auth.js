const crypto = require('crypto');
const { cookies } = require('next/headers');

const SESSION_COOKIE_NAME = 'sayurku_session';
const SESSION_SECRET = process.env.SESSION_SECRET || 'sayurku-secret-key-123456789-system-integration-architecture';

if (process.env.NODE_ENV === 'production' && !process.env.SESSION_SECRET) {
  console.warn("WARNING: SESSION_SECRET is not configured in production environment!");
}

function signSession(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64');
  const signature = crypto.createHmac('sha256', SESSION_SECRET).update(data).digest('hex');
  return `${data}.${signature}`;
}

function verifySession(token) {
  if (!token) return null;
  const [data, signature] = token.split('.');
  if (!data || !signature) return null;
  
  const expectedSignature = crypto.createHmac('sha256', SESSION_SECRET).update(data).digest('hex');
  if (signature !== expectedSignature) return null;
  
  try {
    const payload = JSON.parse(Buffer.from(data, 'base64').toString('utf8'));
    return payload;
  } catch (error) {
    return null;
  }
}

function getSessionUser() {
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySession(token);
}

function setSessionCookie(user) {
  const payload = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role || 'buyer'
  };
  const token = signSession(payload);
  const cookieStore = cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24, // 1 day
    path: '/'
  });
}

function deleteSessionCookie() {
  const cookieStore = cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

module.exports = {
  getSessionUser,
  setSessionCookie,
  deleteSessionCookie
};
