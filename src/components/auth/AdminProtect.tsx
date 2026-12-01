import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../../hooks/useRedux";

const AdminProtect = () => {
  const { isAuthenticate, role } = useAppSelector((state) => state.auth);

  if (!isAuthenticate) {
    return <Navigate to="/" replace />;
  }

  if (role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default AdminProtect;
