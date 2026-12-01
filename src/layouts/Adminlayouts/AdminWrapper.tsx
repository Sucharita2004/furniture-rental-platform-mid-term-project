import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";

import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";

const DRAWER_WIDTH = 260;

const AdminWrapper = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        width: "100%",
        bgcolor: "background.default",
      }}
    >
      <AdminNavbar
        drawerWidth={DRAWER_WIDTH}
        onMenuClick={() => setMobileOpen(true)}
      />

      <AdminSidebar
        drawerWidth={DRAWER_WIDTH}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { xs: "100%", lg: `calc(100% - ${DRAWER_WIDTH}px)` },
          minWidth: 0,
          minHeight: "100vh",
          overflowX: "hidden",
        }}
      >
        <Box sx={{ height: 88 }} />

        <Box
          sx={{
            width: "100%",
            boxSizing: "border-box",
            p: { xs: 2, sm: 3, md: 3 },
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default AdminWrapper;