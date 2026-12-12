# Zerodha & Kite Trading Platform

A full-stack **Zerodha-inspired trading platform** featuring a marketing website and a Kite-style trading terminal. Built using **React (Vite), Node.js, Express 5, and MongoDB (Mongoose)**.

The platform provides secure JWT authentication, user-specific portfolios, paper trading, order execution, funds management, and responsive dashboards for mobile, tablet, and desktop devices.

## Live Demo

Explore the deployed application:

| Service | Live URL |
|---|---|
| Frontend | https://zerodha-frontend-j4fx.onrender.com |
| Kite Dashboard | https://zerodha-dashboard-tknf.onrender.com |
| Backend API | https://zerodha-backend-dnjr.onrender.com |

**Quick Access:**
- [Visit Zerodha Frontend](https://zerodha-frontend-j4fx.onrender.com)
- [Open Kite Trading Dashboard](https://zerodha-dashboard-tknf.onrender.com)
- [Backend API](https://zerodha-backend-dnjr.onrender.com/)

---

## Project Structure

```text
Zerodha - Copy/
│
├── backend/          # Express 5 + MongoDB REST API
│   ├── Authentication
│   ├── Orders
│   ├── Holdings
│   ├── Positions
│   ├── Funds
│   └── Watchlist
│
├── frontend/         # Zerodha Marketing Website
│   ├── Landing Page
│   ├── Products
│   ├── Pricing
│   ├── Support
│   ├── Login
│   └── Signup
│
├── dashboard/        # Kite Trading Terminal
│   ├── Watchlist
│   ├── Summary
│   ├── Orders
│   ├── Holdings
│   ├── Positions
│   ├── Funds
│   └── Profile
│
├── render.yaml       # Render deployment configuration
└── README.md
```

---

## Features

### 1. Authentication & User Management

- User registration and login with JWT authentication.
- Secure password hashing using bcryptjs.
- Automatic unique Client ID generation (`ZDxxxx`).
- Login using Email or Client ID.
- Automatic starter paper-trading portfolio creation.
- Seamless Single Sign-On (SSO) between the frontend and Kite dashboard.
- Dedicated profile page to view and update account information.
- User-specific portfolio and account management.

### 2. Kite Trading Terminal

**Watchlist**
- Search and add trading instruments.
- Remove instruments from the watchlist.
- View market depth information.
- Allocation doughnut chart.
- Quick Buy and Sell actions.

**Order Execution**
- Supports BUY and SELL orders.
- CNC (Long-term) and MIS (Intraday) product types.
- LIMIT and MARKET order types.
- Margin and holdings validation.
- Automatic portfolio and available margin updates.

**Portfolio Management**
- Real-time portfolio summary and KPI cards.
- Order history with BUY/SELL filters.
- Holdings with dynamic Profit & Loss calculations.
- Holdings performance bar chart.
- Positions with quick Exit functionality.
- Funds management with Add Funds and Withdraw modals.

### 3. Funds Management

- Initial paper-trading balance of ₹1,00,000.
- Add funds through a UPI-based modal.
- Withdraw available funds.
- Updated available margin after successful transactions.

### 4. Responsive User Interface

- Responsive layouts for mobile, tablet, and desktop.
- Fixed frontend navigation bar.
- Mobile navigation drawer.
- Sticky dashboard TopBar.
- Responsive dashboard sidebar.
- Mobile bottom navigation for:
  - Watchlist
  - Summary
  - Orders
  - Holdings
  - Funds

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | REST API |
| Charts | Chart.js / Recharts (as implemented) |
| Deployment | Render |
| Version Control | Git, GitHub |

---

## Local Development Setup

### Prerequisites

Make sure you have installed:

- Node.js (v18 or later)
- npm
- MongoDB Atlas account or local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone <your-github-repository-url>
```

Navigate to the project directory:

```bash
cd "Zerodha - Copy"
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
MONGO_URL=your_mongodb_connection_string
PORT=3000
JWT_SECRET=your_super_secret_jwt_key
CORS_ORIGINS=https://zerodha-frontend-j4fx.onrender.com,https://zerodha-dashboard-tknf.onrender.com
```

Start the backend:

```bash
npm start
```

For development with automatic server restarts:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:3000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_URL=http://localhost:3000
VITE_DASHBOARD_URL=http://localhost:5174
```

Start the frontend:

```bash
npm run dev -- --port 5173
```

Frontend runs at:

```text
http://localhost:5173
```

### 4. Kite Dashboard Setup

Open another terminal:

```bash
cd dashboard
npm install
```

Create a `.env` file inside the `dashboard` folder:

```env
VITE_API_URL=http://localhost:3000
VITE_FRONTEND_URL=http://localhost:5173
```

Start the dashboard:

```bash
npm run dev -- --port 5174
```

Dashboard runs at:

```text
http://localhost:5174
```

---

## Deployment on Render

The project is deployed as three separate Render services.

| Service | Render Service Type | Status |
|---|---|---|
| zerodha-backend | Web Service | Deployed |
| zerodha-frontend | Static Site | Deployed |
| zerodha-dashboard | Static Site | Deployed |

### Production Environment Variables

**Backend**

```env
NODE_ENV=production
MONGO_URL=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_jwt_secret
CORS_ORIGINS=https://zerodha-frontend-j4fx.onrender.com,https://zerodha-dashboard-tknf.onrender.com
```

**Frontend**

```env
VITE_API_URL=https://zerodha-backend-dnjr.onrender.com
VITE_DASHBOARD_URL=https://zerodha-dashboard-tknf.onrender.com
```

**Dashboard**

```env
VITE_API_URL=https://zerodha-backend-dnjr.onrender.com
VITE_FRONTEND_URL=https://zerodha-frontend-j4fx.onrender.com
```

### Deployment Configuration

The repository includes a `render.yaml` file for deploying all three services using Render Blueprint.

Alternatively, each service can be deployed individually.

**Important Deployment Notes:**

1. Configure MongoDB Atlas Network Access to allow connections from your Render backend.
2. Add the correct frontend and dashboard URLs to backend CORS configuration.
3. Configure SPA rewrite rules for both static sites:

   | Setting | Value |
   |---|---|
   | Source | `/*` |
   | Destination | `/index.html` |
   | Action | Rewrite |

4. Update Vite environment variables whenever service URLs change.
5. Redeploy the frontend and dashboard after changing their environment variables because Vite injects these values during the build process.
6. Never commit `.env` files, JWT secrets, or database credentials to GitHub.

---

## API Overview

The backend provides REST APIs for authentication and trading operations.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Authenticate user |
| PUT | `/api/auth/profile` | Update user profile |
| POST | `/newOrder` | Execute a trading order |
| GET | `/health` | Backend health check |

Additional API routes manage:

- Watchlist
- Holdings
- Positions
- Orders
- Funds

---

## Verification & Testing

### Frontend Build

```bash
cd frontend
npm install
npm run build
```

### Frontend Tests

```bash
npm test -- --watchAll=false
```

### Dashboard Build

```bash
cd dashboard
npm install
npm run build
```

### Backend

```bash
cd backend
npm install
npm start
```

---

## Important Disclaimer

This project is developed for **educational and demonstration purposes**.

- Trading functionality uses paper-trading logic.
- No actual stock market orders are executed.
- Funds and balances are simulated.
- UPI functionality is a demonstration interface and does not process real payments.
- This project is not affiliated with or officially endorsed by Zerodha.

---

## Author

**Nigam Chauhan**

GitHub: [View GitHub Profile](https://github.com/nigamchauhan18)

---

⭐ If you find this project interesting, consider giving it a star on GitHub!