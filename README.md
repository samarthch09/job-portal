<div align="center">

# 💼 Job Portal

A full-stack job board where companies post openings and candidates discover, apply to, and
track roles — built end-to-end with **Next.js**, **MongoDB**, and **Redux Toolkit**.

**[Live Demo](https://job-portal-teal.vercel.app)** · [Report a Bug](https://github.com/Abdullah-moiz/job-portal/issues) · [Request a Feature](https://github.com/Abdullah-moiz/job-portal/issues)

</div>

---

## Overview

Job Portal is a two-sided marketplace: employers post roles and manage applicants, while job
seekers search, apply with a CV, bookmark listings, and follow their application status — all
from a single dashboard. The app is built as a monolithic Next.js project, using API routes as
the backend and MongoDB/Mongoose for persistence, with JWT-based authentication guarding both
the UI and the API.

This repo also doubles as a demonstration of taking an existing MVP and hardening it: the
frontend was rebuilt around a small reusable UI kit, several real bugs were fixed along the way
(see [Notable fixes](#notable-fixes--improvements)), and a couple of UX features (search/filter,
optimistic UI, empty/loading states) were layered on top of the original feature set.

## Features

**Job seekers**
- Sign up / sign in / password reset with JWT auth
- Search and filter live job listings (keyword + job type)
- View full job details, plus automatically surfaced related roles
- Apply to a job with a PDF CV upload
- Bookmark jobs and manage them from a dashboard
- Track the status of every application (pending / approved / rejected)

**Employers**
- Post a job with structured fields (category, type, experience, vacancies, deadline)
- View and search all applicants for a posting in a data table
- Approve or reject applications with optimistic UI updates
- Download an applicant's CV directly from the table

**Platform**
- JWT validation middleware on every authenticated API route
- Responsive, accessible UI with loading skeletons and empty states throughout
- SEO metadata on the landing page

## Tech Stack

| Layer          | Tools |
|----------------|-------|
| Framework      | [Next.js 13](https://nextjs.org/) (Pages Router, API routes) |
| Styling        | [Tailwind CSS](https://tailwindcss.com/) with a custom design system |
| State          | [Redux Toolkit](https://redux-toolkit.js.org/) |
| Data fetching  | [SWR](https://swr.vercel.app/) (incl. `useSWRInfinite` for pagination) |
| Database       | [MongoDB](https://www.mongodb.com/) via [Mongoose](https://mongoosejs.com/) |
| Auth           | [jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken), [bcryptjs](https://www.npmjs.com/package/bcryptjs), cookie-based token storage via `js-cookie` |
| Validation     | [Joi](https://joi.dev/) (server), custom form validation (client) |
| File uploads   | [Formidable](https://www.npmjs.com/package/formidable) / [Multer](https://www.npmjs.com/package/multer) |
| UI utilities   | react-data-table-component, react-select, react-icons, react-toastify, react-loader-spinner |

## Architecture

```
pages/
├── api/                  # REST-style API routes (auth + job)
├── auth/                 # Login / register / forget-password
├── frontend/             # Authenticated app screens (jobs, apply, dashboard...)
└── index.js              # Landing page

components/
├── ui/                   # Reusable design-system primitives (Button, Field, Badge, Loader...)
├── NavBar.jsx, Footer.jsx, AuthLayout.jsx
└── JobsCard.jsx, *DataTable.jsx

models/                   # Mongoose schemas: User, Job, ApplyJob, Bookmark
Services/                 # Typed fetch wrappers around the API, grouped by domain
Utils/                    # Redux slices (User, Job, AppliedJob)
Store/                    # Redux store configuration
middleware/                # JWT validation middleware for API routes
DB/connectDB.js           # Mongoose connection helper
```

The frontend never talks to MongoDB directly — every page goes through a thin `Services/`
layer that wraps `fetch` calls to the API routes, which in turn go through
`middleware/tokenValidation.js` and Mongoose models. Client state (current user, job list,
applied/bookmarked jobs) lives in three Redux slices and is kept in sync with `swr` responses.

## Getting Started

### Prerequisites
- Node.js 18+
- A MongoDB connection string (local or [Atlas](https://www.mongodb.com/atlas))

### Installation

```bash
git clone https://github.com/Abdullah-moiz/job-portal.git
cd job-portal
npm install
```

### Environment variables

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

| Variable                    | Description                                   |
|------------------------------|------------------------------------------------|
| `DB_URI`                    | MongoDB connection string                      |
| `JWT_SECREAT`                | Secret used to sign/verify JWTs                 |
| `NEXT_PUBLIC_API_BASE_URL`  | Base URL the frontend uses to call the API (`http://localhost:3000` locally) |

### Run locally

```bash
npm run dev       # start the dev server on http://localhost:3000
npm run build     # production build
npm run start     # serve the production build
npm run lint      # lint the project
```

> **Note:** CV downloads write to `public/uploads`, which works locally but not on read-only
> hosts like Vercel's free tier. Point `multer`/`formidable` at S3, Firebase Storage, or another
> object store for production file persistence.

## Deploying to Render

This repo includes a [`render.yaml`](render.yaml) Blueprint, so the whole service is defined as
code. Steps:

1. **Push this repo to GitHub** (Render deploys from a Git repo).
2. **Set up MongoDB Atlas** (Render doesn't host databases for this project) — create a free
   cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas), create a database user, and
   under Network Access allow `0.0.0.0/0` (or Render's static outbound IPs on paid plans) so
   Render can reach it. Copy the connection string.
3. **Create the service on Render:**
   - Dashboard → **New** → **Blueprint** → connect your repo → Render reads `render.yaml`
     and creates a Web Service automatically.
   - *(Or manually: **New** → **Web Service**, connect the repo, and set Build Command to
     `npm install && npm run build`, Start Command to `npm run start`.)*
4. **Set environment variables** on the service (Render's dashboard → Environment):
   - `DB_URI` → your Atlas connection string
   - `JWT_SECREAT` → Render can auto-generate this (the Blueprint does), or set your own
   - `NEXT_PUBLIC_API_BASE_URL` → **the service's own Render URL**, e.g.
     `https://job-portal.onrender.com`
5. **Important — two-step deploy for the first release:** `NEXT_PUBLIC_*` variables are baked
   into the JS bundle at *build* time, not read at runtime. Render only knows your service's
   final `.onrender.com` URL after the first deploy creates it. So:
   - Deploy once with `NEXT_PUBLIC_API_BASE_URL` left blank (or any placeholder) — Render
     will assign your URL.
   - Copy that URL into `NEXT_PUBLIC_API_BASE_URL` in the environment settings, then trigger
     **Manual Deploy → Clear build cache & deploy** so the variable gets baked into a fresh
     build.
   - (If you're using a custom domain instead, you can set this correctly from the start.)

**Known limitation:** CV uploads are written to `public/uploads` on local disk. Render's free
web services use an *ephemeral filesystem* — anything written after build is wiped on every
restart/redeploy. Uploads will work during a session but won't survive a redeploy. For a real
deployment, swap the upload logic (`Services/job`, `pages/api/job/applyJob.js`) to write to
S3, Cloudinary, or another object store — see [Roadmap](#roadmap).

## Notable fixes & improvements

While rebuilding the frontend, a few real issues in the original implementation were fixed:

- **Session-wiping bug** — a `beforeunload` handler in `_app.js` cleared the auth cookie and
  `localStorage` on *every* page refresh, silently logging users out. Removed.
- **Silent form validation** — forms validated one field at a time and stopped at the first
  error, so users only ever saw a single message per submit. Rewritten to validate the whole
  form and surface every error at once.
- **Unconfirmed password mismatch** — the "forgot password" form logged a toast when the two
  password fields didn't match but was missing a `return`, so it called the API anyway. Fixed.
- **Stale table data** — two data tables read Redux state into local state with an empty
  `useEffect` dependency array, so they could render before the data had actually loaded.
  Fixed the dependency arrays.
- **Duplicated toasts** — `<ToastContainer />` was mounted individually on ~6 pages; centralized
  into `_app.js`.

## Screenshots

> Replace these placeholders with fresh screenshots of the redesigned UI.

| Home | Job Listings | Job Details |
|------|--------------|-------------|
| _screenshot_ | _screenshot_ | _screenshot_ |

| Dashboard | Post a Job | Applications |
|-----------|------------|--------------|
| _screenshot_ | _screenshot_ | _screenshot_ |

## Roadmap

- [ ] Move CV storage to S3 / Firebase Storage for production persistence
- [ ] Server-side pagination + full-text search (MongoDB text index) instead of client-side filtering
- [ ] Email notifications on application status change
- [ ] Automated tests (Jest + React Testing Library, Playwright for e2e)
- [ ] Role-based access control (separate employer/candidate account types)

## Author

**Abdullah Moiz**
[GitHub](https://www.github.com/Abdullah-moiz)

If this project was useful or interesting, consider leaving a ⭐️ on the repo!

## License

This project is available under the [MIT License](LICENSE).
