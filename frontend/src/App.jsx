import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";
import DashboardRedirect from "./pages/dashboard/DashboardRedirect";
import StudentDashboard from "./pages/dashboard/StudentDashboard";
import TeacherDashboard from "./pages/dashboard/TeacherDashboard";

export default function App() {
  return (
    <Routes>
      {/* Pages with the navbar and footer */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/terms" element={<Terms />} />

        {/* Logged-in users only */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardRedirect />} />
        </Route>
        <Route element={<ProtectedRoute roles={["student"]} />}>
          <Route path="/dashboard/student" element={<StudentDashboard />} />
        </Route>
        <Route element={<ProtectedRoute roles={["instructor", "admin"]} />}>
          <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Login and register use their own split-screen layout (no navbar) */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}
