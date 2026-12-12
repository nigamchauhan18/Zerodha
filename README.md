# Zerodha & Kite Trading Platform

A full-stack Zerodha landing platform and Kite trading terminal built with **React (Vite)**, **Node.js / Express 5**, and **MongoDB (Mongoose)**. Includes complete JWT authentication, user-scoped portfolios, live order execution, funds management, and responsive layouts across mobile, tablet, and desktop.

---

## Project Structure

```text
Zerodha - Copy/
├── backend/       # Express 5 + MongoDB REST API (Auth, Orders, Holdings, Positions, Funds, Watchlist)
├── frontend/      # Zerodha Marketing & Account Portal (Landing, Products, Pricing, Support, Login, Signup)
├── dashboard/     # Kite Trading Terminal (Watchlist, Summary, Orders, Holdings, Positions, Funds, Profile)
├── render.yaml    # Render Blueprint configuration for all 3 services
└── README.md
```

---

## Features

- **Complete Authentication**:
  - Sign up (`POST /api/auth/signup`) with hashed passwords (`bcryptjs`), automatic unique Client ID generation (`ZDxxxx`), and starter paper-trading portfolio seeding (₹1,00,000 available margin, starter holdings, positions, and watchlist).
  - Sign in (`POST /api/auth/login`) using Email or Client ID.
  - Seamless SSO handoff from `frontend` (**Open Kite**) to `dashboard`, plus direct login/signup inside `dashboard`.
  - Dedicated `/profile` page in `dashboard` to view account/margin details and update user profile (`PUT /api/auth/profile`).
- **Trading Terminal (`dashboard`)**:
  - **Watchlist**: Live search, add/remove instruments, market depth info modal, allocation doughnut chart, and Buy/Sell triggers.
  - **Order Execution (`POST /newOrder`)**: Supports `BUY` / `SELL`, `CNC` (Longterm) / `MIS` (Intraday), `LIMIT` / `MARKET`, margin & holdings validation, and automatic portfolio + margin updates.
  - **Portfolio Views**: Real-time `Summary` KPIs, `Orders` history with `BUY`/`SELL` filters, `Holdings` with dynamic P&L and bar chart, `Positions` with quick Exit, and `Funds` with instant UPI Add/Withdraw modals.
- **Responsive UI**:
  - Fixed top navbar on `frontend` with mobile collapse drawer.
  - Responsive `dashboard` with sticky TopBar, mobile drawer, and mobile bottom navigation bar (`Watchlist`, `Summary`, `Orders`, `Holdings`, `Funds`).

---

## Local Development Setup

### Prerequisites
- Node.js `v18+` (tested on `v20.17.0`)
- A MongoDB Atlas connection string (or local MongoDB instance)

### 1. Backend (`http://localhost:3000`)
Create `backend/.env`:
```env
MONGO_URL=your_mongodb_connection_string
PORT=3000
JWT_SECRET=your_super_secret_jwt_key
```

Run the backend:
```bash
cd backend
npm install
npm start
```
*(Use `npm run dev` if you want `nodemon` auto-reload during development.)*

### 2. Frontend Landing App (`http://localhost:5173`)
```bash
cd frontend
npm install
npm run dev -- --port 5173
```

Optional `frontend/.env`:
```env
VITE_API_URL=http://localhost:3000
VITE_DASHBOARD_URL=http://localhost:5174
```

### 3. Kite Dashboard App (`http://localhost:5174`)
```bash
cd dashboard
npm install
npm run dev -- --port 5174
```

Optional `dashboard/.env`:
```env
VITE_API_URL=http://localhost:3000
VITE_FRONTEND_URL=http://localhost:5173
```

---

## Deploying to Render

This repository contains **3 separate services** (`backend`, `frontend`, and `dashboard`). Push the repository to GitHub first (make sure `.gitignore` excludes `node_modules/` and `.env`), then deploy either via **Render Blueprint** or **Manually**.

### Option A: Deploy with `render.yaml` (Blueprint)
1. Push your code to GitHub.
2. Open the [Render Dashboard](https://dashboard.render.com/) → **New +** → **Blueprint**.
3. Connect your GitHub repository. Render will detect `render.yaml` and create:
   - `zerodha-backend` (Web Service)
   - `zerodha-frontend` (Static Site)
   - `zerodha-dashboard` (Static Site)
4. Fill in the prompted environment variables (`MONGO_URL`, `CORS_ORIGINS`, `VITE_API_URL`, `VITE_DASHBOARD_URL`, `VITE_FRONTEND_URL`) once the service URLs are assigned, then trigger a redeploy on the static sites so Vite bakes the production URLs into `dist/`.

### Option B: Manual Setup on Render

#### Step 1: Deploy Backend (Web Service)
1. **New +** → **Web Service** → Connect your GitHub repo.
2. Configure:
   - **Name**: `zerodha-backend`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/health`
3. Add **Environment Variables**:
   - `NODE_ENV` = `production`
   - `MONGO_URL` = `<your MongoDB Atlas URI>`
   - `JWT_SECRET` = `<strong random secret string>`
   - `CORS_ORIGINS` = `https://zerodha-frontend.onrender.com,https://zerodha-dashboard.onrender.com` *(update after Step 2 & 3 with your exact Render URLs)*
4. Deploy and copy your backend URL (e.g. `https://zerodha-backend.onrender.com`).

> **MongoDB Atlas Note**: In MongoDB Atlas → **Network Access**, make sure Render's outbound IPs are allowed (or `0.0.0.0/0` for cloud hosting) so the Render backend can connect.

#### Step 2: Deploy Frontend (Static Site)
1. **New +** → **Static Site** → Connect the same GitHub repo.
2. Configure:
   - **Name**: `zerodha-frontend`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
3. Add **Environment Variables**:
   - `VITE_API_URL` = `https://zerodha-backend.onrender.com`
   - `VITE_DASHBOARD_URL` = `https://zerodha-dashboard.onrender.com`
4. Under **Redirects/Rewrites**, add a SPA rewrite rule so React Router paths (`/login`, `/signup`, `/pricing`, etc.) do not 404 on page refresh:
   - **Source**: `/*`
   - **Destination**: `/index.html`
   - **Action**: `Rewrite`

#### Step 3: Deploy Dashboard (Static Site)
1. **New +** → **Static Site** → Connect the same GitHub repo.
2. Configure:
   - **Name**: `zerodha-dashboard`
   - **Root Directory**: `dashboard`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
3. Add **Environment Variables**:
   - `VITE_API_URL` = `https://zerodha-backend.onrender.com`
   - `VITE_FRONTEND_URL` = `https://zerodha-frontend.onrender.com`
4. Under **Redirects/Rewrites**, add the same SPA rewrite rule:
   - **Source**: `/*`
   - **Destination**: `/index.html`
   - **Action**: `Rewrite`

#### Step 4: Final Sync
- Copy the final `.onrender.com` URLs of `zerodha-frontend` and `zerodha-dashboard` into `CORS_ORIGINS` on `zerodha-backend` (comma-separated, no trailing slashes) and save to redeploy.
- Note: Vite injects `VITE_*` variables at build time—if you change `VITE_API_URL`, `VITE_DASHBOARD_URL`, or `VITE_FRONTEND_URL`, click **Manual Deploy → Clear build cache & deploy** on that Static Site.

---

## Verification & Testing

```bash
# Frontend build & unit tests
cd frontend
npm run build
npm test -- --watchAll=false

# Dashboard build
cd dashboard
npm run build
```
