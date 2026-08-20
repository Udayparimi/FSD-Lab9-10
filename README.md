# Hotel Payment Tracker — Next.js Frontend

This is a Next.js (App Router) rewrite of the React/Vite frontend. **The
Express/MongoDB/Nodemailer backend is unchanged** — copy your existing
`backend/` folder alongside this project (or keep it where it is) and run
it exactly as before.

## What changed

- React Router SPA → Next.js App Router, with file-based routes under
  `app/` (`/`, `/registration`, `/payments`, `/reports`, `/analytics`,
  `/about`).
- **Server-side rendering (SSR)**: `Home`, `About`, `Reports`, and
  `Analytics` are React Server Components. Reports/Analytics fetch payment
  data from the API on the server on every request (`cache: "no-store"`)
  and render fully-formed HTML before it reaches the browser.
- **Client-side rendering (CSR)**: `Payments` and `Registration` are
  server components that fetch the initial list on the server (so the
  first paint already has data, no loading spinner), then hand off to a
  `"use client"` component (`PaymentsClient.jsx` / `RegistrationClient.jsx`)
  that owns the interactive state — search/filter, modals, add/edit/delete
  — and re-fetches from the API in the browser after every mutation.
- Mobile-first responsive design with Tailwind CSS: a real hamburger menu
  on small screens (the old Navbar had no mobile treatment), stacked
  grids/cards below `sm`/`md` breakpoints, horizontally-scrollable tables,
  and a full-width scrollable modal on small screens.
- Tailwind CSS is now compiled via PostCSS (`tailwindcss`/`autoprefixer`)
  instead of the CDN `<script>` tag.
- Font Awesome and the Poppins Google Font are loaded the same way as
  before, via `<link>` tags in the root layout.

## Project structure

```
app/
  layout.jsx                 # root layout: Navbar, fonts, metadata
  globals.css                # Tailwind + ported custom styles
  page.jsx                   # Home (Server Component)
  about/page.jsx              # About (Server Component)
  reports/page.jsx            # Reports (Server Component, SSR data fetch)
  analytics/page.jsx          # Analytics (Server Component, SSR data fetch)
  payments/
    page.jsx                  # Server Component: SSR initial fetch
    PaymentsClient.jsx         # "use client": CSR interactivity (CRUD)
  registration/
    page.jsx                  # Server Component: SSR initial fetch
    RegistrationClient.jsx     # "use client": CSR interactivity (CRUD)
components/
  Navbar.jsx                  # "use client": mobile hamburger menu
  Footer.jsx
lib/
  api.js                      # fetch wrapper for /api/payments and /api/registrations
  paymentStats.js             # report/analytics calculations
public/
  image/hotel.jpg
```

## Setup

1. Install dependencies (requires internet access to the npm registry):

   ```bash
   npm install
   ```

2. Copy the env file and adjust if your backend runs somewhere other than
   `http://localhost:5000`:

   ```bash
   cp .env.example .env.local
   ```

3. In a separate terminal, start the existing backend (unchanged):

   ```bash
   cd backend
   npm install
   npm start   # or: node server.js
   ```

   Make sure `backend/.env` has a valid `MONGO_URI` and, if you want
   payment-receipt emails to send, the `SMTP_*` values.

4. Start the Next.js dev server:

   ```bash
   npm run dev
   ```

   Next.js will print a local URL (typically `http://localhost:3000`).

## Build for production

```bash
npm run build
npm start
```

Make sure `NEXT_PUBLIC_API_URL` points at your deployed backend (it's
read both at request time on the server and in the browser, so it needs
to be reachable from wherever `npm start`/your host runs, not just from
the browser).

## Notes

- The registration form's file input still only sends the **filename** to
  the backend (no multer/file storage there), matching the original
  behavior.
- The "Room Occupancy" percentages on the Analytics page are static
  placeholders (no occupancy data source exists in the API) — preserved
  from the original app.
- If the backend isn't running, SSR pages fall back to an empty state
  instead of crashing (errors are logged server-side).
