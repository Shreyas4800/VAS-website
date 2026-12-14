const jwt = require('jsonwebtoken');
const env = require('../config/env');

const COOKIE_NAME = 'vas_session';
const SESSION_SECONDS = 60 * 60;

function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: env.cookieSameSite,
    path: '/',
    maxAge: SESSION_SECONDS * 1000,
  };
}

function issueSession(user, res) {
  const token = jwt.sign({ sub: user.id }, env.jwtSecret, {
    algorithm: 'HS256',
    expiresIn: SESSION_SECONDS,
    issuer: 'vas-spectrometers-api',
    audience: 'vas-spectrometers-web',
  });
  res.cookie(COOKIE_NAME, token, sessionCookieOptions());
}

function clearSession(res) {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: env.cookieSameSite,
    path: '/',
  });
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    savedProductIds: (user.savedProducts || []).map((product) => String(product?._id || product)),
  };
}

module.exports = { issueSession, clearSession, publicUser };
