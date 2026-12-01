import { Box, Button, Typography } from "@mui/material";
import { FiShoppingBag, FiDownload } from "react-icons/fi";

const OrdersHeader = () => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "center" },
        flexDirection: { xs: "column", sm: "row" },
        gap: 2,
        mb: 4,
        width: "100%",
      }}
    >
      <Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 2,
              bgcolor: "#F8EFCF",
              color: "#17243D",
              fontSize: 22,
            }}
          >
            <FiShoppingBag />
          </Box>

          <Typography
            component="h1"
            sx={{
              fontSize: { xs: 24, md: 30 },
              fontWeight: 800,
              color: "#17243D",
            }}
          >
            Orders Management
          </Typography>
        </Box>

        <Typography
          component="p"
          sx={{ mt: 1, fontSize: 14, color: "#7B8495" }}
        >
          Track and manage furniture rental orders.
        </Typography>
      </Box>

      <Button
        variant="outlined"
        startIcon={<FiDownload />}
        sx={{
          px: 2.5,
          py: 1.2,
          borderRadius: 2,
          color: "#17243D",
          borderColor: "#DDE1E9",
          bgcolor: "#FFFFFF",
          "&:hover": {
            borderColor: "#17243D",
            bgcolor: "#F8F9FC",
          },
        }}
      >
        Export Orders
      </Button>
    </Box>
  );
};

export default OrdersHeader;