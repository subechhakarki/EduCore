# EduCore

EduCore is an online learning website we are building for our web development module. Students can sign up, browse courses and keep track of their progress, and teachers can manage their courses.

## What it has so far

- Home page, course catalogue and course details pages
- Register and login with full validation on both the frontend and the backend
- Login is saved with a JWT cookie, so you stay logged in after refreshing
- Student dashboard and teacher/admin dashboard, chosen by your role
- Admins can change users' roles (student, teacher, admin)
- Courses CRUD: teachers create, edit and delete their own courses
- Announcements CRUD: teachers post, edit and delete announcements on their courses
- My profile page: see and edit your name, email, password and picture, or delete your account
- Role-based access control (RBAC) on every write route

## Built with

- Frontend: React, Vite and Tailwind CSS
- Backend: Node.js, Express and PostgreSQL

## How to run it

1. Start PostgreSQL and copy `backend/.env.example` to `backend/.env`, then fill in your values
2. In `backend`: `npm install` then `npm run dev` (runs on port 8000). The tables and a default admin are created on start.
3. Optional: `npm run seed` in `backend` adds a demo teacher, a demo student, three courses and two announcements
4. In `frontend`: `npm install` then `npm run dev`
5. Open http://localhost:5173

| Account | Email | Password |
| --- | --- | --- |
| Admin | admin@educore.test | Admin@123 |
| Teacher (after `npm run seed`) | teacher@educore.test | Teacher@123 |
| Student (after `npm run seed`) | student@educore.test | Student@123 |

## Validation rules

| Field | Rule |
| --- | --- |
| Name | 2 to 100 characters, letters, spaces, dots, apostrophes and hyphens |
| Email | Valid email, at most 150 characters, must not already be registered |
| Password | 8 to 72 characters with at least one letter, one number and one symbol |
| Confirm password | Must match the password |
| Terms | Must be ticked |

The same rules are in `frontend/src/validators/authValidator.js` and `backend/src/validators/authValidator.js`, so the form shows errors before sending and the API still rejects bad data from tools like Postman.

## API and who can use it (RBAC)

Roles: `student`, `instructor` (shown as Teacher) and `admin`. The `protect` middleware checks the login cookie, `authorize(...roles)` checks the role, and the controllers check ownership (a teacher can only change their own courses and announcements; an admin can change anything).

| Method | Route | Guest | Student | Teacher | Admin |
| --- | --- | --- | --- | --- | --- |
| GET | /api/courses | yes | yes | yes | yes |
| GET | /api/courses/:id | published | published | published + own drafts | all |
| GET | /api/courses/mine | no | no | own courses | all courses |
| POST | /api/courses | no | no | yes | yes |
| PUT | /api/courses/:id | no | no | own only | any |
| DELETE | /api/courses/:id | no | no | own only | any |
| GET | /api/announcements | no | published courses | own courses | all |
| POST | /api/announcements | no | no | own courses only | any course |
| PUT | /api/announcements/:id | no | no | own only | any |
| DELETE | /api/announcements/:id | no | no | own only | any |
| GET | /api/auth/me | no | own account | own account | own account |
| PUT | /api/auth/me | no | own account | own account | own account |
| PUT | /api/auth/me/picture | no | own account | own account | own account |
| DELETE | /api/auth/me | no | own account | own account | own account (not the last admin) |
| GET | /api/users | no | no | no | yes |
| PATCH | /api/users/:id/role | no | no | no | yes |

Changing your email or password and deleting your account also need your current password. A wrong one gets `403 Current password is incorrect`.

Guests get `401 Not logged in`, the wrong role gets `403`, and a teacher touching someone else's course gets `403 You can only manage your own courses`.

## Pages

| Path | Who | What |
| --- | --- | --- |
| `/` | everyone | Landing page |
| `/courses` | everyone | Course catalogue with search and category filter |
| `/courses/:id` | everyone | Course details and its announcements |
| `/login`, `/register` | guests | Login and register |
| `/dashboard/student` | students | Student dashboard |
| `/dashboard/teacher` | teachers, admins | Teacher/admin dashboard (admins also manage users) |
| `/dashboard/courses` | teachers, admins | Manage courses (list, edit, delete) |
| `/dashboard/courses/new`, `/dashboard/courses/:id/edit` | teachers, admins | Create and edit a course |
| `/dashboard/announcements` | logged-in users | Read announcements; teachers and admins also post, edit and delete |
| `/profile` | logged-in users | See, edit or delete your own account |

## Folder structure

```
backend/
  server.js               starts Express and mounts the routes
  src/
    config/               database connection and table setup
    constants/            roles and course options
    controllers/          what each route does
    middleware/           auth (protect, authorize), errors, logger
    models/               SQL queries, one file per table
    routes/               URL to controller mapping, with role checks
    scripts/              seed demo data, change a role, list users
    utils/                AppError, JWT helpers, ownership check
    validators/           request body rules
frontend/src/
  api/                    fetch calls to the backend, one file per resource
  components/             reusable UI, grouped by feature
    announcements/ auth/ courses/ dashboard/ landing/ layout/ profile/ ui/
  constants/              course options
  context/                logged-in user (AuthProvider)
  pages/                  one file per route
    auth/ courses/ dashboard/ profile/
  utils/                  dates, roles, course images
  validators/             form rules (same as the backend)
```
