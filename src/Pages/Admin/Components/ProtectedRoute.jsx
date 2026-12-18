import { Navigate } from "react-router-dom";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

const ProtectedRoute = ({ children, permission }) => {
  const { user } = useAuthStateContext();

  // Jika belum login, arahkan ke halaman login
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // Jika tidak memiliki permission, arahkan ke Dashboard
  if (permission && !user.permission?.includes(permission)) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;