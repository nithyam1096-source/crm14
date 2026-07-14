/**
 * ProtectedRoute Component
 * Redirects to /login if user is not authenticated
 * Wraps protected pages inside the Layout
 */
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ isAuthenticated }) => {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
};

export default ProtectedRoute;
