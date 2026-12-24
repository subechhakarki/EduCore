import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Home from "./pages/Home";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import CourseCatalog from "./pages/courses/CourseCatalog";
import CourseDetails from "./pages/courses/CourseDetails";
import DashboardRedirect from "./pages/dashboard/DashboardRedirect";
import StudentDashboard from "./pages/dashboard/StudentDashboard";
import TeacherDashboard from "./pages/dashboard/TeacherDashboard";
import ManageCourses from "./pages/dashboard/ManageCourses";
import CourseEditor from "./pages/dashboard/CourseEditor";
import Announcements from "./pages/dashboard/Announcements";
import Profile from "./pages/profile/Profile";
import ManageUsers from "./pages/admin/ManageUsers";
import { STAFF_ROLES } from "./utils/roles";

export default function App() {
  return (
    <Routes>
      {/* Pages with the navbar and footer */}
      <Route element={<Layout />}>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<CourseCatalog />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/terms" element={<Terms />} />

        {/* Any logged-in user */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardRedirect />} />
          <Route path="/dashboard/announcements" element={<Announcements />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* Students only */}
        <Route element={<ProtectedRoute roles={["student"]} />}>
          <Route path="/dashboard/student" element={<StudentDashboard />} />
        </Route>

        {/* Teachers (instructor) and admins only */}
        <Route element={<ProtectedRoute roles={STAFF_ROLES} />}>
          <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
          <Route path="/dashboard/courses" element={<ManageCourses />} />
          <Route path="/dashboard/courses/new" element={<CourseEditor />} />
          <Route path="/dashboard/courses/:id/edit" element={<CourseEditor />} />
        </Route>

        {/* Admins only */}
        <Route element={<ProtectedRoute roles={["admin"]} />}>
          <Route path="/dashboard/users" element={<ManageUsers />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Login and register use their own split-screen layout (no navbar) */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}
