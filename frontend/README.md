# EduCore – Frontend

React + Vite + Tailwind CSS, set up the same way as the class project.

The frontend is **not connected to the backend yet**. The login and register
forms are only checked in the browser and print the values with `console.log`.

## Run it

```bash
cd frontend
npm install
npm run dev
```

## Pages

| Route       | Page                     |
| ----------- | ------------------------ |
| `/`         | `src/pages/Home.jsx`     |
| `/login`    | `src/pages/Login.jsx`    |
| `/register` | `src/pages/Register.jsx` |
| `/terms`    | `src/pages/Terms.jsx`    |
| anything else | `src/pages/NotFound.jsx` |

## Folders

```
src/
├── assets/            images (logo, background pattern, course images)
├── components/
│   ├── auth/          AuthCard (split layout for login + register)
│   ├── landing/       Hero, Stats, ExploreCourses, CourseCard, CourseFilters
│   ├── layout/        Container, Navbar, Footer, Layout
│   └── ui/            Button, Card, Input, PasswordInput, Alert, Logo
├── data/              sample courses + Terms and Conditions text
├── pages/             Home, Login, Register, Terms, NotFound
└── utils/             validators.js
```
