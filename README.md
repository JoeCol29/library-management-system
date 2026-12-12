# 📚 Library Management System

A full-stack library catalog, personal reading list, borrow request tracker, study space booking, and community book review platform built with **React**, **NestJS**, **Prisma**, and **SQLite**.

---

## 🌐 Live Deployment

- **Frontend (Vercel):** https://vercel.app **Backend API (Render):** https://onrender.com## ✨ Key Features

- **Book Catalog & Search:** Browse, filter by genre, sort by title/author, and view real-time copy availability.
- **Book Reviews & Star Ratings (Advanced Feature):** Interactive 1–5 star rating widget and reader reviews on book detail pages (`GET/POST /books/:bookId/reviews`) with live average score aggregation.
- **Persistent Reading List & Borrow Requests:** Global state managed with React `Context + useReducer` + `localStorage`, enabling members to submit borrow requests (`POST /borrow-requests`) straight from their reading list.
- **Automated Overdue Fine Calculation:** Server-side fine calculator (`calculateFine`) verified with Jest unit tests, automatically computing late fees when librarians mark requests `RETURNED`.
- **Study Space Reservations & Conflict Detection:** Native HTML date/time booking form with backend overlap validation (`HTTP 409 Conflict` on double-booked slots) and live **My Bookings** self-service cancellation.
- **Role-Based Admin Dashboard:** Protected `/admin` route (`JwtAuthGuard` + `RolesGuard`) enabling librarians to approve/reject/return borrow requests and monitor all space bookings.

---

## 🗂️ Project Structure

```text
library-management-system/
├── api/                  # NestJS REST API (Auth, Books, Genres, Users, Spaces, Bookings, BorrowRequests, Reviews)
│   ├── prisma/           # SQLite schema & migrations
│   └── test/             # Supertest E2E test suite
├── client/               # React + Vite frontend
│   └── src/
│       ├── components/   # Navbar, ProtectedRoute, BookGrid, SearchBar
│       ├── context/      # ReadingListContext (useReducer + localStorage)
│       └── pages/        # HomePage, BookDetail, ReadingListPage, LoginPage, RegisterPage, SpaceBookingPage, AdminPage
├── CONTRIBUTIONS.md      # Solo implementation breakdown
└── DEPLOYMENT.md         # Production deployment & troubleshooting guide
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

### 2. Run Unit & E2E Tests

```bash
cd api
npm test
npm run test:e2e
```

### 3. Start the React Client (`http://localhost:5173`)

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
| `GET` | `/books/:bookId/reviews` | Public | Fetch reader reviews and average star rating |
| `POST` | `/books/:bookId/reviews` | Bearer JWT | Submit or update a 1–5 star rating and review |
| `GET` | `/genres` | Public | List all book genres |
| `GET` | `/spaces` | Public | List available study rooms and capacities |
| `POST` | `/borrow-requests` | Bearer JWT | Create borrow request(s) from the reading list |
| `GET` | `/borrow-requests/my` | Bearer JWT | View the logged-in member's borrow requests |
| `GET` | `/borrow-requests` | Librarian | List all member borrow requests |
| `PATCH` | `/borrow-requests/:id` | Librarian | Update request status (`APPROVED`, `RETURNED`, `REJECTED`) and compute late fines |
| `GET` | `/bookings` | Bearer JWT | Fetch the logged-in user's active space bookings |
| `POST` | `/bookings` | Bearer JWT | Create a booking (`409` if slot overlaps) |
| `GET` | `/bookings/admin` | Librarian | View all space bookings across the library |
| `DELETE` | `/bookings/:id` | Bearer JWT | Cancel an existing reservation |

---

## 📸 Live Application Screenshot

![Library Management System Live Catalog](docs/screenshots/catalog.png)

---

## 📸 Application Screenshots

### Book Catalog & Genre Filtering
![Catalog View](https://githubusercontent.com)

### Book Reviews & Star Ratings (Advanced Feature)
![Book Reviews & Star Ratings](https://githubusercontent.com)

### Study Space Booking & My Bookings
![Study Space Booking](https://githubusercontent.com)

### Librarian Admin Dashboard
![Librarian Admin Dashboard](https://githubusercontent.com)
