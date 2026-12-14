const crypto = require('node:crypto');
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const env = require('./config/env');
const authRoutes = require('./routes/authRoutes');
const catalogRoutes = require('./routes/catalogRoutes');
const inquiryRoutes = require('./routes/inquiryRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const { AppError, errorHandler, notFound } = require('./middleware/errors');
const mongoose = require('mongoose');

const app = express();
const allowedOrigins = new Set(env.frontendOrigins);
const unsafeMethods = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

app.disable('x-powered-by');
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      baseUri: ["'self'"],
      objectSrc: ["'none'"],
      frameAncestors: ["'none'"],
      imgSrc: ["'self'", 'data:'],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
      scriptSrc: ["'self'"],
      connectSrc: ["'self'"],
    },
  },
}));
app.use(cors({
  credentials: true,
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    return callback(null, false);
  },
}));
app.use((req, res, next) => {
  if (unsafeMethods.has(req.method) && req.headers.origin && !allowedOrigins.has(req.headers.origin)) {
    return next(new AppError(403, 'Requests from this origin are not allowed', 'ORIGIN_NOT_ALLOWED'));
  }
  return next();
});
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());
app.use((req, res, next) => {
  const requestId = crypto.randomUUID();
  const startedAt = Date.now();
  res.setHeader('X-Request-Id', requestId);
  res.on('finish', () => {
    console.info(`${requestId} ${req.method} ${req.path} ${res.statusCode} ${Date.now() - startedAt}ms`);
  });
  next();
});
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: 'draft-8', legacyHeaders: false }));

app.get('/api/v1/health/live', (req, res) => res.json({ data: { status: 'alive' } }));
app.get('/api/v1/health/ready', (req, res, next) => {
  if (mongoose.connection.readyState !== 1) return next(new AppError(503, 'Database is not ready', 'DATABASE_NOT_READY'));
  return res.json({ data: { status: 'ready', database: 'connected' } });
});
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1', catalogRoutes);
app.use('/api/v1/inquiries', inquiryRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/admin', adminRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
