import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: ReactNode;
  iconBg: string;
}

const StatCard = ({
  title,
  value,
  change,
  icon,
  iconBg,
}: StatCardProps) => {
  return (
    <Box
      sx={{
        p: { xs: 2, sm: 2.5 },
        bgcolor: "#FFFFFF",
        border: "1px solid #E8EAF0",
        borderRadius: 3,
        boxShadow: "0 4px 20px rgba(23,36,61,0.03)",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 25px rgba(23,36,61,0.08)",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Typography
          component="p"
          sx={{ fontSize: 13, fontWeight: 600, color: "#7B8495" }}
        >
          {title}
        </Typography>

        <Box
          sx={{
            width: 46,
            height: 46,
            flexShrink: 0,
            borderRadius: 2,
            bgcolor: iconBg,
            color: "#17243D",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: 21,
          }}
        >
          {icon}
        </Box>
      </Box>

      <Typography
        component="p"
        sx={{
          mt: 2,
          fontSize: { xs: 25, sm: 30 },
          fontWeight: 800,
          color: "#17243D",
        }}
      >
        {value}
      </Typography>

      <Typography
        component="p"
        sx={{ mt: 1, fontSize: 12, color: "#43866B" }}
      >
        {change}
      </Typography>
    </Box>
  );
};

export default StatCard;