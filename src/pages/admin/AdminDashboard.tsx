
import { Box, Typography } from "@mui/material";
import { FiActivity } from "react-icons/fi";

import DashboardHeader from "../../components/Admin/Dashboard/DashboardHeader";
import DashboardStats from "../../components/Admin/Dashboard/DashboardStats";
import RecentOrders from "../../components/Admin/Dashboard/RecentOrders";
import RentalSummary from "../../components/Admin/Dashboard/RentalSummary";

const AdminDashboard = () => {
  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        minHeight: "100%",
        p: { xs: 2, sm: 2.5, md: 3 },
        bgcolor: "#F3F4F6",
      }}
    >
      <DashboardHeader />

      {/* Business Overview */}
      <Box sx={{ mt: 3.5, mb: 2.5 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1.5,
          }}
        >
          <Box>
            <Typography
              sx={{
                color: "#17243D",
                fontSize: 19,
                fontWeight: 850,
              }}
            >
              Business Overview
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                color: "#8992A0",
                fontSize: 12,
              }}
            >
              Your store performance at a glance
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.8,
              px: 1.5,
              py: 0.9,
              bgcolor: "#FFFFFF",
              border: "1px solid #E8E5DD",
              borderRadius: "9px",
            }}
          >
            <FiActivity size={14} color="#B18C43" />
            <Typography
              sx={{
                color: "#8C6A25",
                fontSize: 10,
                fontWeight: 800,
              }}
            >
              STORE ANALYTICS
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Statistics */}
      <DashboardStats />

      {/* Insights heading */}
      <Box
        sx={{
          mt: 4,
          mb: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography
            sx={{
              color: "#17243D",
              fontSize: 18,
              fontWeight: 850,
            }}
          >
            Store Activity
          </Typography>
          <Typography
            sx={{
              mt: 0.5,
              color: "#8992A0",
              fontSize: 12,
            }}
          >
            Orders and category performance
          </Typography>
        </Box>
      </Box>

      {/* Main Dashboard Content */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            xl: "minmax(0, 1.65fr) minmax(280px, 1fr)",
          },
          gap: 2.5,
          alignItems: "stretch",
        }}
      >
        <RecentOrders />
        <RentalSummary />
      </Box>
    </Box>
  );
};

export default AdminDashboard;
