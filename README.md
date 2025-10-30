# Expense Tracker (MERN)

Simple MERN-stack Expense Tracker with optional features:
- Auth (JWT) — register / login per-user expenses
- CRUD for expenses (title, amount, category, date)
- Filters (category / date range)
- Category-wise chart (Chart.js)
- React (Vite), Express, MongoDB, Tailwind/CSS

Prerequisites
- Node.js >= 16, npm
- MongoDB (local or Atlas)

Getting started

1. Backend
- cd backend
- copy `.env.example` -> `.env` and set:
  - MONGO_URI (mongodb connection string)
  - JWT_SECRET (secret key for tokens)
- npm install
- npm run dev     # using nodemon
- Default API: http://localhost:5000

2. Frontend
- cd frontend
- npm install
- npm run dev     # Vite dev server (usually http://localhost:5173)

Environment
- Frontend optionally can set VITE_API_URL to point to backend (default http://localhost:5000).

API (overview)
- POST /api/auth/register  { email, password } -> { token, user }
- POST /api/auth/login     { email, password } -> { token, user }
- All /api/expenses endpoints require Authorization: Bearer <token>
  - GET /api/expenses
  - POST /api/expenses      { title, amount, category, date }
  - PUT /api/expenses/:id
  - DELETE /api/expenses/:id

Notes
- Frontend stores JWT in localStorage (key: token).
- Expenses are scoped to authenticated user.
- Charts use react-chartjs-2 / Chart.js — data is derived client-side.
- For production, serve the built frontend from a static server and secure JWT handling (httpOnly cookies recommended).

License
- Provided as-is for assignment/demo purposes.
