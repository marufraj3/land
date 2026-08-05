# Production Landing Page Builder

A React + Express + SQLite product landing-page and COD order platform. One secure admin panel can create and manage unlimited product landing pages.

## Included

- Unlimited landing pages with unique URL slugs
- Draft/published state and page duplication
- Visual editor: reorder, show/hide, duplicate and remove sections
- Admin control for hero, badges, gallery, video, features, colors, sizes, reviews, offers, FAQ, checkout and CTA
- Product image upload (JPG, PNG, WebP, GIF; maximum 5 MB)
- Server-side order validation and price calculation
- Stock-aware color and size validation
- Bcrypt admin passwords, expiring JWT sessions and rate limiting
- SQLite database with WAL mode and indexes
- Order status management and CSV export
- Responsive storefront and admin dashboard

## Requirements

- Node.js 20+
- npm 10+

## Install

```bash
npm install
cp .env.example .env
```

Edit `.env` before the first start. Use a strong password and a random JWT secret of at least 32 characters.

## Development

```bash
npm run dev
```

- Storefront: `http://localhost:5173/`
- Admin: `http://localhost:5173/admin`
- API health: `http://localhost:3000/api/health`

## Production

```bash
npm run check
npm start
```

Open `http://localhost:3000/admin`. The default landing page is available at `/` and `/home`; every other published page uses `/{slug}`.

## Persistent data and backup

By default, `data/landing-pages.sqlite` stores users, pages and orders. Uploaded images are in `data/uploads/`. Back up the complete `data/` directory and set `DATA_DIR` to persistent storage when deploying.

The initial administrator is created only when the user table is empty. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` before first start. Changing environment values later does not reset an existing password.

## Useful commands

- `npm run lint` — TypeScript check
- `npm run build` — production frontend and server build
- `npm run check` — type-check and build
- `npm start` — production server
- `bash scripts/run-e2e.sh` — login, page CRUD, publish, order and status end-to-end test

## Deployment notes

- Use HTTPS and a reverse proxy.
- Set strong `JWT_SECRET` and `ADMIN_PASSWORD` values.
- Use a persistent `DATA_DIR` and automated backups.
- For multiple app replicas, migrate SQLite to PostgreSQL and uploads to object storage.
