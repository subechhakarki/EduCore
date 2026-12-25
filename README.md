# EduCore

EduCore is an educational platform: a full-stack web app where teachers publish courses and announcements, students browse them and manage their own profile, and admins look after the accounts.

It has a React frontend and an Express API with a PostgreSQL database. Every rule that matters (who can do what, what a valid form looks like, which files are allowed) is checked on the backend, and the frontend repeats the form rules so people see mistakes before they send anything.

## What it has so far

- Home page, course catalogue and course details pages
- Register and login with full validation on both the frontend and the backend
- Login is saved with a JWT cookie, so you stay logged in after refreshing
- Student dashboard and teacher/admin dashboard, chosen by your role
- Manage users: admins add, edit and delete users, search by name or email, filter by role and move through pages
- Profile pictures are uploaded as files. Students and teachers must have one, admins can skip it
- Courses CRUD: teachers create, edit and delete their own courses
- Announcements CRUD: teachers post, edit and delete announcements on their courses
- My profile page: see and edit your name, email, password and picture, or delete your account
- Role-based access control (RBAC) on every write route
- Login limit and security headers (see Security)
- Toast messages, loading placeholders and empty states on every list
- Works from phones up to 2560px wide screens

## Built with

- Frontend: React, Vite and Tailwind CSS
- Backend: Node.js, Express and PostgreSQL, with multer (uploads), helmet and express-rate-limit (security)

## How it works

1. The browser loads the React app. Vite forwards every request that starts with `/api` or `/uploads` to the backend on port 8000.
2. Each request goes through a route, then the middleware (login, role, file upload, login limit), then a controller, then a model that runs the SQL query.
3. Logging in sets a JWT in an `httpOnly` cookie. When a route checks your role, it reads it fresh from the database, so a role change works straight away.
4. Profile pictures are saved in `backend/uploads/`, and the database only stores their path.

## How to run it

1. Start PostgreSQL and copy `backend/.env.example` to `backend/.env`, then fill in your values
2. In `backend`: `npm install` then `npm run dev` (runs on port 8000). The tables and a default admin are created on start.
3. Optional: `npm run seed` in `backend` adds two teachers, ten students, five courses and two announcements, with profile pictures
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
| Profile picture | PNG, JPG or WEBP, 1 MB at most. Required for students and teachers, optional for admins |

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
| DELETE | /api/auth/me/picture | no | no | no | own picture |
| DELETE | /api/auth/me | no | own account | own account | own account (not the last admin) |
| GET | /api/users | no | no | no | yes |
| POST | /api/users | no | no | no | yes |
| PUT | /api/users/:id | no | no | no | yes |
| PATCH | /api/users/:id/role | no | no | no | yes |
| DELETE | /api/users/:id | no | no | no | yes |

Pictures are sent as `multipart/form-data` in a field called `profilePicture`: on register, `PUT /api/auth/me/picture`, `POST /api/users` and `PUT /api/users/:id`. Everything else is JSON.

`GET /api/users` takes `search`, `role`, `page` and `limit` (10 by default, 50 at most), for example `/api/users?search=maya&role=student&page=1`.

Changing your email or password and deleting your account also need your current password. A wrong one gets `403 Current password is incorrect`.

Guests get `401 Not logged in`, the wrong role gets `403`, and a teacher touching someone else's course gets `403 You can only manage your own courses`.

## Security

- **Login limit** (express-rate-limit): after 10 failed logins for the same email from the same address, that email gets `429` for 15 minutes. Successful logins are not counted. Restarting the backend resets it.
- **Security headers** (helmet) on every response.
- **Uploads**: the backend checks the size and reads the first bytes of the file, so a text file renamed to `.png` is rejected. Files get a random name and are saved in `backend/uploads/`, which is not in git.
- Passwords are hashed with bcrypt, and the login cookie can't be read by JavaScript (`httpOnly`).

## Pages

| Path | Who | What |
| --- | --- | --- |
| `/` | everyone | Landing page |
| `/courses` | everyone | Course catalogue with search and category filter |
| `/courses/:id` | everyone | Course details and its announcements |
| `/login`, `/register` | guests | Login and register |
| `/dashboard/student` | students | Student dashboard |
| `/dashboard/teacher` | teachers, admins | Teacher/admin dashboard (admins also see the newest users) |
| `/dashboard/users` | admins | Manage users (list, search, filter, add, edit, delete) |
| `/dashboard/courses` | teachers, admins | Manage courses (list, edit, delete) |
| `/dashboard/courses/new`, `/dashboard/courses/:id/edit` | teachers, admins | Create and edit a course |
| `/dashboard/announcements` | logged-in users | Read announcements; teachers and admins also post, edit and delete |
| `/profile` | logged-in users | See, edit or delete your own account |

## Folder structure

```
backend/
  server.js               starts Express and mounts the routes
  uploads/                profile pictures (created on start, not in git)
  src/
    config/               database connection, table setup, uploads folder
    constants/            roles, course options, picture rules
    controllers/          what each route does
    middleware/           auth, file upload, login limit, errors, logger
    models/               SQL queries, one file per table
    routes/               URL to controller mapping, with role checks
    scripts/              seed demo data, change a role, list users
    utils/                AppError, JWT helpers, picture files, ownership check
    validators/           request body rules
frontend/src/
  api/                    fetch calls to the backend, one file per resource
  assets/                 logo, background pattern and course pictures
  components/             reusable UI, grouped by feature
    announcements/ auth/ courses/ dashboard/ landing/ layout/ profile/ ui/ users/
  constants/              course options
  context/                logged-in user and toast messages
  data/                   sample courses for the home page, text of the terms page
  pages/                  one file per route
    admin/ auth/ courses/ dashboard/ profile/
  utils/                  dates, roles, course images, form data
  validators/             form rules (same as the backend)
```

## Not built yet

- Enrolling in a course, lessons, assignments and grades
- Password reset by email
- The course cards and numbers on the home page are sample data
