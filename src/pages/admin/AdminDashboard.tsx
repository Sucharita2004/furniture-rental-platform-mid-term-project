
import { Box, Typography } from "@mui/material";
import { FiGrid } from "react-icons/fi";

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
        m: 0,
        p: { xs: 2, sm: 3, md: 3.5 },
        bgcolor: "#F5F6F9",
      }}
    >
      {/* Dashboard Header */}
      <Box
        sx={{
          mb: 3.5,
          p: { xs: 2, sm: 2.5 },
          bgcolor: "#FFFFFF",
          border: "1px solid #ECEEF2",
          borderRadius: "18px",
          boxShadow: "0 4px 20px rgba(23,36,61,0.035)",
        }}
      >
        <DashboardHeader />
      </Box>

      {/* Dashboard Section Heading */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 1.5,
          mb: 2.5,
        }}
      >
        <Box>
          <Typography
            component="h2"
            sx={{
              color: "#17243D",
              fontSize: { xs: 17, sm: 19 },
              fontWeight: 800,
            }}
          >
            Business Overview
          </Typography>

          <Typography
            component="p"
            sx={{
              mt: 0.5,
              color: "#9299A6",
              fontSize: 13,
              fontWeight: 400,
            }}
          >
            Monitor your furniture rental business
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            px: 1.7,
            py: 1,
            bgcolor: "#FFF8E8",
            border: "1px solid #F2E5C5",
            borderRadius: "10px",
          }}
        >
          <FiGrid size={15} color="#B58B39" />

          <Typography
            sx={{
              color: "#8C6A25",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            Store Statistics
          </Typography>
        </Box>
      </Box>

      {/* Statistics Cards */}
      <Box
        sx={{
          width: "100%",
          mb: 4,
        }}
      >
        <DashboardStats />
      </Box>

      {/* Recent Orders and Rental Summary */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            xl: "minmax(0, 1.7fr) minmax(280px, 1fr)",
          },
          gap: { xs: 2, md: 3 },
          width: "100%",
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
