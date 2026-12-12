# EduCore

## Running the app

1. Start the backend (port 8000): `cd backend` then `npm run dev`
2. Start the frontend (port 5173): `cd frontend` then `npm run dev`
3. Open http://localhost:5173

The frontend calls `/api/...` and Vite forwards those requests to the backend
(see `frontend/vite.config.js`), so both servers must be running.

## Dashboards (sprint 3)

- New accounts are students and land on `/dashboard/student` after login.
- Teachers (`instructor`) and admins land on `/dashboard/teacher`.
- To test the teacher or admin dashboard, change a user's role from the backend folder:
  `node src/scripts/setRole.js someone@example.com instructor` (or `admin`, `student`).

## Default admin

When the backend starts, it creates an admin account if it does not exist yet:

- Email: `admin@educore.test`
- Password: `Admin@123`

You can change these with `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `backend/.env`
(only used the first time, when the account is created).

Log in as the admin to see **Manage users** on the dashboard, where you can promote or demote
anyone between Student, Teacher and Admin. The admin-only API routes are:

- `GET /api/users?search=&role=` lists users
- `PATCH /api/users/:id/role` with `{ "role": "instructor" }` changes a role
