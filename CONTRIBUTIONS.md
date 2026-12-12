# Individual Capstone Contributions

## Developer: Solo Full-Stack Implementation

I designed, implemented, tested, deployed, and documented the entire **Library Management System** capstone end-to-end across all architectural layers:

- **Database Schema & Migrations (`api/prisma/schema.prisma`):** Modeled `User`, `Genre`, `Book`, `Review`, `BorrowRequest`, `Space`, and `Booking` with strict Prisma enums (`Role`, `BorrowStatus`, `BookingStatus`) and unique constraints.
- **Authentication & Role-Based Access Control (`api/src/auth`):** Implemented JWT registration/login, `JwtAuthGuard`, and `RolesGuard` (`LIBRARIAN` vs. `MEMBER`).
- **Borrow Request Lifecycle & Overdue Fine Engine (`api/src/borrow-requests`):** Built member borrow request submission from the reading list, librarian approval/return workflows, and deterministic server-side fine calculation (`calculateFine`).
- **Study Space Reservations & Overlap Prevention (`api/src/spaces`, `api/src/bookings`):** Implemented room auto-seeding, time-window conflict detection (`HTTP 409 Conflict`), and user-scoped booking cancellation.
- **Advanced Feature — Book Reviews & Star Ratings (`api/src/reviews`, `BookDetail.jsx`):** Built per-user upserted 1–5 star ratings, live average score aggregation, and an interactive star review widget.
- **Frontend State & Protected Routing (`client/src`):** Built `ReadingListContext` (`useReducer` + `localStorage`), `ProtectedRoute`, `SpaceBookingPage` with live **My Bookings**, and the `/admin` Librarian Dashboard.
- **Automated Testing & Documentation (`api/src/**/*.spec.ts`, `api/test/*.e2e-spec.ts`):** Authored Jest unit tests for fine calculation and mocked booking conflict detection, plus Supertest E2E tests covering `401`, `403`, and `409` responses.
