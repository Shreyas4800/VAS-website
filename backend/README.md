# VAS Spectrometers API

Express and MongoDB API for the VAS Spectrometers showcase site. It provides a public product catalog, application catalog, product recommendations, enquiries, customer accounts with saved instruments, and an administrator workspace.

## Local setup

1. Copy `.env.example` to `.env` and enter your MongoDB connection string and a unique random `JWT_SECRET` of at least 32 characters.
2. Install packages with `npm install`.
3. Add sample catalog records with `npm run seed`.
4. Create the first administrator with `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` set in `.env`, then run `npm run create:admin`. Remove `ADMIN_PASSWORD` from `.env` after setup.
5. Start the API with `npm run dev` (or `npm start`). It listens on port 3000 by default.

The frontend Vite dev server proxies `/api` to `http://localhost:3000`. For another frontend origin, set `FRONTEND_ORIGINS` to a comma-separated allowlist. In production, use HTTPS; for a cross-site frontend/API deployment, configure `COOKIE_SAME_SITE=none` and serve both over HTTPS.

## API

All routes use the `/api/v1` prefix.

| Route | Access | Purpose |
| --- | --- | --- |
| `GET /health/live` | Public | Process liveness |
| `GET /health/ready` | Public | MongoDB readiness |
| `GET /products` | Public | Search, filter, and paginate published instruments |
| `GET /products/:slug` | Public | Instrument details |
| `GET /applications` | Public | Published metal applications |
| `POST /recommendations` | Public | Score a shortlist from metal, operation scale, and priority |
| `POST /inquiries` | Public, rate limited | Submit a sales enquiry |
| `POST /auth/register` | Public, rate limited | Create a customer account |
| `POST /auth/login` | Public, rate limited | Sign in |
| `POST /auth/logout` | Public | Clear the session cookie |
| `GET /auth/me` | Customer | Current account and saved instrument IDs |
| `GET /users/me/saved-products` | Customer | Saved published instruments |
| `POST /users/me/saved-products/:productId` | Customer | Save an instrument |
| `DELETE /users/me/saved-products/:productId` | Customer | Remove a saved instrument |
| `/admin/*` | Administrator | Manage products, applications, enquiries, and dashboard counts |

Authentication uses a short-lived, signed JWT in an HttpOnly cookie. The API does not return the token to browser JavaScript. Customer registration cannot grant administrator privileges; use the one-time admin creation script for initial access.

## Security and credentials

Do not commit `.env` or put credentials in source control. The MongoDB credential previously pasted in the project conversation should be rotated in Atlas before the API is run. Replace it in your local `.env`; keep the new value private. The seed and administrator scripts write to MongoDB, so run them only after checking the configured database.
