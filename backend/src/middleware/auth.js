const jwt = require('jsonwebtoken');
const User = require('../models/User');
const env = require('../config/env');
const { AppError } = require('./errors');

async function authenticate(req, res, next) {
  try {
    const token = req.cookies?.vas_session;
    if (!token) throw new AppError(401, 'Please sign in to continue', 'AUTH_REQUIRED');

    let claims;
    try {
      claims = jwt.verify(token, env.jwtSecret, {
        algorithms: ['HS256'],
        issuer: 'vas-spectrometers-api',
        audience: 'vas-spectrometers-web',
      });
    } catch {
      throw new AppError(401, 'Your session has expired. Please sign in again', 'SESSION_EXPIRED');
    }

    const user = await User.findById(claims.sub);
    if (!user) throw new AppError(401, 'Your account is no longer available', 'ACCOUNT_NOT_FOUND');

    req.user = user;
    return next();
  } catch (error) {
    return next(error);
  }
}

function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    return next(new AppError(403, 'Administrator access is required', 'ADMIN_REQUIRED'));
  }
  return next();
}

module.exports = { authenticate, requireAdmin };
