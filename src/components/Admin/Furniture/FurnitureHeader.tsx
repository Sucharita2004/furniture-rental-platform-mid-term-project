
import { Avatar, Box, Button, Typography } from "@mui/material";
import { FiBox, FiPlus } from "react-icons/fi";

interface FurnitureHeaderProps {
  onAddClick: () => void;
}

const FurnitureHeader = ({ onAddClick }: FurnitureHeaderProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "center" },
        flexDirection: { xs: "column", sm: "row" },
        gap: 2,
        mb: 3.5,
      }}
    >
      <Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Avatar
            variant="rounded"
            sx={{
              width: 46,
              height: 46,
              bgcolor: "#F2E8CD",
              color: "#17243D",
              borderRadius: "13px",
            }}
          >
            <FiBox size={22} />
          </Avatar>

          <Typography
            component="h2"
            sx={{
              color: "#17243D",
              fontSize: { xs: 22, sm: 28 },
              fontWeight: 800,
              letterSpacing: "-0.6px",
            }}
          >
            Furniture Management
          </Typography>
        </Box>

        <Typography sx={{ mt: 1, color: "#858C99", fontSize: 13 }}>
          Manage your furniture inventory and rental prices.
        </Typography>
      </Box>

      <Button
        variant="contained"
        startIcon={<FiPlus size={18} />}
        onClick={onAddClick}
        sx={{
          bgcolor: "#17243D",
          color: "#FFFFFF",
          px: 2.7,
          py: 1.3,
          borderRadius: "30px",
          textTransform: "none",
          fontSize: 13,
          fontWeight: 700,
          boxShadow: "0 4px 12px rgba(23,36,61,0.12)",
          "&:hover": {
            bgcolor: "#263B5D",
          },
        }}
      >
        Add Furniture
      </Button>
    </Box>
  );
};

export default FurnitureHeader;
