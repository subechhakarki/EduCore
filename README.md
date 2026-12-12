# EduCore

EduCore is an online learning website we are building for our web development module. Students can sign up, browse courses and keep track of their progress, and teachers can manage their courses.

## What it has so far

- Home page with a course catalogue
- Register and login, connected to our Express backend
- Login is saved with a JWT cookie, so you stay logged in after refreshing
- Student dashboard and teacher/admin dashboard, chosen by your role
- Admins can change users' roles (student, teacher, admin)

## Built with

- Frontend: React, Vite and Tailwind CSS
- Backend: Node.js, Express and PostgreSQL

## How to run it

1. Start PostgreSQL and add a `.env` file in the `backend` folder
2. In `backend`: `npm install` then `npm run dev` (runs on port 8000)
3. In `frontend`: `npm install` then `npm run dev`
4. Open http://localhost:5173
