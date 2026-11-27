# Library Management System

## Schema Decisions

The Book model stores a genreId foreign key pointing at the Genre table rather than embedding genre details inside each book record.

Data integrity - a genre name lives in exactly one row, so renaming or editing it never leaves stale copies scattered across book records.

Storage efficiency - repeating the same genre string on hundreds of books wastes space compared to a single ID reference.

Query flexibility - Prisma can traverse the relation to fetch all books in Science or each genre with its book count without scanning and matching text values.

## Stretch: Review model

An optional Review model (bookId, userId, rating, comment) adds a many-to-many style relation between User and Book, letting patrons attach ratings and comments to titles they have read.

## Prisma vs. document databases

In MongoDB I would embed a small array of tags directly on each book document for fast reads. In Prisma/Postgres that same convenience costs update anomalies, so relations plus joins replace embedding - more explicit wiring but far cleaner consistency when data changes.

---

## Backend API Setup & Reference (NestJS)

A RESTful backend API for managing the library catalog, built with **NestJS**, **Prisma ORM**, **SQLite**, and **JWT Role-Based Access Control (RBAC)**.

### Features
- **Authentication & RBAC:** Registration and login (`POST /auth/register`, `POST /auth/login`) with `bcrypt` password hashing, JWT authentication, and `@Roles('LIBRARIAN')` route protection.
- **Rate Limiting:** Login route protected against brute-force attempts via `@nestjs/throttler`.
- **Catalog CRUD & Querying:** Full CRUD for **Genres** (`/genres`) and **Books** (`/books`), including `genreId` filtering, `title`/`author` search, and `page`/`limit` pagination.
- **User Profile:** Authenticated profile lookup (`GET /users/profile`).

### Getting Started

```bash
cd api
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```

The server runs on **`http://localhost:3000`**.

### API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Register a `MEMBER` or `LIBRARIAN` account |
| `POST` | `/auth/login` | Public (Rate-limited) | Authenticate and receive a JWT `access_token` |
| `GET` | `/users/profile` | Authenticated | View the logged-in user's profile |
| `GET` | `/genres` | Public | List all genres |
| `GET` | `/genres/:id` | Public | Get a single genre and its books |
| `POST` | `/genres` | `LIBRARIAN` | Create a new genre |
| `PATCH` | `/genres/:id` | `LIBRARIAN` | Update a genre |
| `DELETE` | `/genres/:id` | `LIBRARIAN` | Delete a genre |
| `GET` | `/books` | Public | List books (`?genreId=`, `?search=`, `?page=`, `?limit=`) |
| `GET` | `/books/:id` | Public | Get a single book by ID |
| `POST` | `/books` | `LIBRARIAN` | Create a new book |
| `PATCH` | `/books/:id` | `LIBRARIAN` | Update a book |
| `DELETE` | `/books/:id` | `LIBRARIAN` | Delete a book |

### Postman Collection
Import **`docs/postman_collection.json`** into Postman to test all endpoints.

---

## Backend API Setup & Reference (NestJS)

A RESTful backend API for managing the library catalog, built with **NestJS**, **Prisma ORM**, **SQLite**, and **JWT Role-Based Access Control (RBAC)**.

### Features
- **Authentication & RBAC:** Registration and login (`POST /auth/register`, `POST /auth/login`) with `bcrypt` password hashing, JWT authentication, and `@Roles('LIBRARIAN')` route protection.
- **Rate Limiting:** Login route protected against brute-force attempts via `@nestjs/throttler`.
- **Catalog CRUD & Querying:** Full CRUD for **Genres** (`/genres`) and **Books** (`/books`), including `genreId` filtering, `title`/`author` search, and `page`/`limit` pagination.
- **User Profile:** Authenticated profile lookup (`GET /users/profile`).

### Getting Started

```bash
cd api
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```

The server runs on **`http://localhost:3000`**.

### API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Register a `MEMBER` or `LIBRARIAN` account |
| `POST` | `/auth/login` | Public (Rate-limited) | Authenticate and receive a JWT `access_token` |
| `GET` | `/users/profile` | Authenticated | View the logged-in user's profile |
| `GET` | `/genres` | Public | List all genres |
| `GET` | `/genres/:id` | Public | Get a single genre and its books |
| `POST` | `/genres` | `LIBRARIAN` | Create a new genre |
| `PATCH` | `/genres/:id` | `LIBRARIAN` | Update a genre |
| `DELETE` | `/genres/:id` | `LIBRARIAN` | Delete a genre |
| `GET` | `/books` | Public | List books (`?genreId=`, `?search=`, `?page=`, `?limit=`) |
| `GET` | `/books/:id` | Public | Get a single book by ID |
| `POST` | `/books` | `LIBRARIAN` | Create a new book |
| `PATCH` | `/books/:id` | `LIBRARIAN` | Update a book |
| `DELETE` | `/books/:id` | `LIBRARIAN` | Delete a book |

### Postman Collection
Import **`docs/postman_collection.json`** into Postman to test all endpoints.
