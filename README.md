# Backend — User Management Dashboard

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and update if needed.
3. Start MongoDB locally or use MongoDB Atlas.
4. Start server:
   ```bash
   npm run dev
   ```

## API Endpoints
- `GET /api/users` — List all users
- `GET /api/users/:id` — Get user by ID
- `POST /api/users` — Create user
- `PUT /api/users/:id` — Update user
- `DELETE /api/users/:id` — Delete user

## Tech Stack
- Node.js, Express.js, MongoDB, Mongoose
