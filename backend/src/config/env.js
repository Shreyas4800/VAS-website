require('dotenv').config();

const { z } = require('zod');

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  MONGO_URI: z.string().min(1, 'MONGO_URI is required'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must contain at least 32 characters'),
  FRONTEND_ORIGINS: z.string().default('http://localhost:5173'),
  COOKIE_SAME_SITE: z.enum(['lax', 'strict', 'none']).default('lax'),
}).refine((value) => value.COOKIE_SAME_SITE !== 'none' || value.NODE_ENV === 'production', {
  path: ['COOKIE_SAME_SITE'],
  message: 'COOKIE_SAME_SITE=none requires NODE_ENV=production and HTTPS',
});

const result = schema.safeParse(process.env);

if (!result.success) {
  const details = result.error.issues.map(({ path, message }) => `${path.join('.')}: ${message}`);
  console.error(`Invalid environment configuration:\n${details.join('\n')}`);
  process.exit(1);
}

const value = result.data;

module.exports = Object.freeze({
  nodeEnv: value.NODE_ENV,
  port: value.PORT,
  mongoUri: value.MONGO_URI,
  jwtSecret: value.JWT_SECRET,
  frontendOrigins: value.FRONTEND_ORIGINS.split(',').map((origin) => origin.trim()).filter(Boolean),
  cookieSameSite: value.COOKIE_SAME_SITE,
  isProduction: value.NODE_ENV === 'production',
});
