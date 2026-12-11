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
