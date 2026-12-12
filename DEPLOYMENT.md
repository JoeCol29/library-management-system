# Deployment Guide & Production Notes

## Live URLs
- **Frontend (Client):** `https://library-management-system-blue-nine.vercel.app` *(replace with your live Vercel/Netlify URL)*
- **Backend (API):** `https://onrender.com` *(replace with your live Render/Railway URL)*

---

## Backend Deployment (`api/` on Render / Railway)
1. **Root Directory:** `api`
2. **Build Command:**
   ```bash
   npm install && npx prisma generate && npx prisma migrate deploy && npm run build
   ```
3. **Start Command:**
   ```bash
   npm run start:prod
   ```
4. **Environment Variables:**
   - `DATABASE_URL`: Database connection string
   - `JWT_SECRET`: Strong production signing secret
   - `CLIENT_URL`: Live frontend URL for CORS allowlisting

---

## Frontend Deployment (`client/` on Vercel / Netlify)
1. **Root Directory:** `client`
2. **Build Command:** `npm run build`
3. **Output Directory:** `dist`
4. **Environment Variables:**
   - `VITE_API_URL`: Live backend API URL (e.g., `https://onrender.com`)

---

## Issues Resolved During Setup & Testing
- **SPA Refresh 404s:** Added `client/public/_redirects` (`/* /index.html 200`) so direct navigation or browser refreshes on `/bookings`, `/reading-list`, and `/admin` resolve cleanly.
- **Jest ESM + Decorator Transformation:** Built a custom `jest-esbuild-transformer.cjs` paired with `ts-jest` so NestJS v11 ESM modules and TypeScript decorator metadata execute cleanly in both unit and Supertest E2E suites.
- **Prisma Version Alignment:** Standardized migrations through `./node_modules/.bin/prisma` inside `api/` to keep Prisma Client v6 synchronized with `api/prisma/schema.prisma`.
