import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/authContext";
import { dashboardPath } from "../../utils/roles";

// /dashboard sends each user to the dashboard for their role
export default function DashboardRedirect() {
  const { user } = useAuth();
  return <Navigate to={dashboardPath(user.role)} replace />;
}
