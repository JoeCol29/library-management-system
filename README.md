# 📚 Library Management System

A full-stack library catalog, personal reading list, and study space booking application built with **React**, **NestJS**, **Prisma**, and **SQLite**.

---

## ✨ Key Features

- **Book Catalog & Search:** Browse, filter by genre, sort by title/author, and view detailed availability for library books.
- **Persistent Reading List:** Global state managed with React `Context + useReducer` and synchronized with `localStorage`, featuring a live navbar counter and dedicated `/reading-list` management view (`Add`, `Remove`, `Clear List`).
- **Authentication & Protected Routes:** Controlled `/login` and `/register` forms backed by JWT authentication, with a `ProtectedRoute` wrapper that preserves the user's intended destination.
- **Study Space Reservations & Conflict Detection:** Interactive booking form using native HTML date/time inputs, backend overlap validation (`HTTP 409 Conflict` for double-booked slots), and a live **My Bookings** dashboard with self-service cancellation.

---

## 🗂️ Project Structure

```text
library-management-system/
├── api/                  # NestJS REST API (Auth, Books, Genres, Users, Spaces, Bookings)
│   └── prisma/           # SQLite schema & migrations
└── client/               # React + Vite frontend
    └── src/
        ├── components/   # Navbar, ProtectedRoute, BookGrid, SearchBar
        ├── context/      # ReadingListContext (useReducer + localStorage)
        └── pages/        # HomePage, BookDetail, ReadingListPage, LoginPage, RegisterPage, SpaceBookingPage
```

---

## 🚀 Getting Started

### 1. Start the NestJS API (`http://localhost:3000`)

```bash
cd api
npm install
npx prisma migrate dev
npm run start:dev
```

### 2. Start the React Client (`http://localhost:5173`)

```bash
cd client
npm install
npm run dev
```

---

## 🔌 API Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Register a new member account |
| `POST` | `/auth/login` | Public | Authenticate and receive a JWT |
| `GET` | `/books` | Public | List, search, and filter catalog books |
| `GET` | `/books/:id` | Public | Retrieve details for a single book |
| `GET` | `/genres` | Public | List all book genres |
| `GET` | `/spaces` | Public | List available study rooms and capacities |
| `GET` | `/bookings` | Bearer JWT | Fetch the logged-in user's active bookings |
| `POST` | `/bookings` | Bearer JWT | Create a booking (`409` if slot overlaps) |
| `DELETE` | `/bookings/:id` | Bearer JWT | Cancel an existing reservation |
