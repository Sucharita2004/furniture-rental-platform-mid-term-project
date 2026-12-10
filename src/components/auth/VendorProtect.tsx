import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../../hooks/useRedux";

const VendorProtect = () => {
  const { isAuthenticate, role } = useAppSelector((state) => state.auth);

  if (!isAuthenticate) {
    return <Navigate to="/login" replace />;
  }
  if (role !== "vendor") {
    if (role === "admin") {
      return <Navigate to="/admin" replace />;
    }
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default VendorProtect;
