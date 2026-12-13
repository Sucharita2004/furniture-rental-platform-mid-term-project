import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { logoutUserThunk } from "../../store/slice/auth.slice";

// Auto Logout Function
const handleAutoLogout = (dispatch: ReturnType<typeof useAppDispatch>) => {
  const expiryTime = Number(localStorage.getItem("authExpiresAt"));

  if (!expiryTime) return;

  const logout = () => {
    dispatch(logoutUserThunk());
  };

  const remainingTime = expiryTime - Date.now();

  if (remainingTime <= 0) {
    logout();
    return;
  }

  const timer = window.setTimeout(logout, remainingTime);

  const checkExpiry = () => {
    if (document.visibilityState === "visible" && Date.now() >= expiryTime) {
      logout();
    }
  };

  document.addEventListener("visibilitychange", checkExpiry);

  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", checkExpiry);
  };
};

const AuthenticationProtect = () => {
  const dispatch = useAppDispatch();

  const { isAuthenticate } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticate) return;

    return handleAutoLogout(dispatch);
  }, [dispatch, isAuthenticate]);

  return isAuthenticate ? <Outlet /> : <Navigate to="/login" replace />;
};

export default AuthenticationProtect;
