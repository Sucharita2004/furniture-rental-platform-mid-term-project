import { Box, Typography, Button } from "@mui/material";
import { FiCalendar } from "react-icons/fi";

const DashboardHeader = () => {
  return (
    <Box
  sx={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: { xs: "flex-start", md: "center" },
    flexDirection: { xs: "column", md: "row" },
    gap: 2,
    mb: 4,
    width: "100%",
  }}
>
      <Box>
        <Typography
          component="h1"
          sx={{
            fontSize: { xs: 24, md: 30 },
            fontWeight: 800,
            color: "#17243D",
          }}
        >
          Dashboard Overview
        </Typography>

        <Typography
          component="p"
          sx={{ mt: 1, fontSize: 14, color: "#7B8495" }}
        >
          Welcome back! Here's what's happening with your store.
        </Typography>
      </Box>

      <Button
        variant="outlined"
        startIcon={<FiCalendar />}
        sx={{
          px: 2,
          py: 1.2,
          borderColor: "#E8EAF0",
          color: "#17243D",
          bgcolor: "#FFFFFF",
          borderRadius: 2,
          "&:hover": {
            borderColor: "#DDBE70",
            bgcolor: "#FFFDF6",
          },
        }}
      >
        Overview
      </Button>
    </Box>
  );
};

export default DashboardHeader;