# IMovies — Movie Ticket Booking System

A full-stack movie ticket booking app built with React, Express, MongoDB and JWT.

## Features
- Register, login and logout with hashed passwords and JWT
- Browse/search movies and view movie details
- Select a date, showtime and seats
- Server-side seat availability validation
- Booking history and cancellation
- Responsive dark cinematic UI
- Demo seed movies

> Payments are intentionally simulated for this academic project. No real payment is collected.

## Requirements
- Node.js 18+
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## 1. Backend setup
Open a terminal in `backend`:

```bash
npm install
```

Copy `.env.example` to `.env` and update values if needed:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/imovies
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Seed sample movies:

```bash
npm run seed
```

Start the backend:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

## 2. Frontend setup
Open another terminal in `frontend`:

```bash
npm install
```

Copy `.env.example` to `.env` (default API URL is already correct):

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173`.

## 3. Typical workflow
1. Register an account.
2. Open a movie.
3. Choose a date and showtime.
4. Select available seats.
5. Confirm the demo booking.
6. View it in **My Bookings**.

## Project structure
```text
IMovies/
  backend/
    src/
      config/       MongoDB connection
      controllers/  API logic
      middleware/   JWT authentication and errors
      models/       User, Movie, Booking
      routes/       REST API routes
      utils/        async wrapper and seed data
    server.js
  frontend/
    src/
      components/
      context/
      pages/
      services/
      App.jsx
      main.jsx
```

## API overview
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (protected)
- `GET /api/movies`
- `GET /api/movies/:id`
- `GET /api/bookings/availability?movieId=...&date=...&showtime=...`
- `POST /api/bookings` (protected)
- `GET /api/bookings/my` (protected)
- `PATCH /api/bookings/:id/cancel` (protected)

## Notes
- Seat availability is checked again on the server when booking.
- A unique database index prevents the same seat from being booked twice for the same movie/date/showtime.
- For a public deployment, use HTTPS, a strong JWT secret, managed MongoDB, and a production frontend build.
