import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("token");
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (role) {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (user?.role !== role) {
      return <Navigate to="/" replace />;
    }
  }

  return children;
}
