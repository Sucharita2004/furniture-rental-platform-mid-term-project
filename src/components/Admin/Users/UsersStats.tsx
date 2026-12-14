
import { Box, Typography } from "@mui/material";

import {
  FiUsers,
  FiUserCheck,
  FiUserX,
  FiBriefcase,
} from "react-icons/fi";

import { useAppSelector } from "../../../hooks/useRedux";

const UsersStats = () => {
  const adminUsers =
    useAppSelector((state) => state.adminUsers.adminUsers) ?? [];

  const totalUsers = adminUsers.length;

  const activeUsers = adminUsers.filter(
    (user) => user.isActive !== false,
  ).length;

  const inactiveUsers = adminUsers.filter(
    (user) => user.isActive === false,
  ).length;

  const totalVendors = adminUsers.filter(
    (user) => user.role === "vendor",
  ).length;

  const stats = [
    {
      title: "Total Users",
      value: totalUsers,
      subtitle: "Registered users",
      icon: FiUsers,
      color: "#DDBE70",
      dark: true,
    },
    {
      title: "Active Users",
      value: activeUsers,
      subtitle: "Currently active",
      icon: FiUserCheck,
      color: "#16865C",
      dark: false,
    },
    {
      title: "Inactive Users",
      value: inactiveUsers,
      subtitle: "Currently inactive",
      icon: FiUserX,
      color: "#D14343",
      dark: false,
    },
    {
      title: "Total Vendors",
      value: totalVendors,
      subtitle: "Registered vendors",
      icon: FiBriefcase,
      color: "#B78B35",
      dark: false,
    },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(1, minmax(0, 1fr))",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(4, minmax(0, 1fr))",
        },
        gap: { xs: 1.25, sm: 1.75, md: 2 },
        mb: { xs: 2, sm: 2.5, md: 3 },
      }}
    >
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <Box
            key={item.title}
            sx={{
              minWidth: 0,
              p: { xs: 1.8, sm: 2, md: 2.5 },
              borderRadius: { xs: "13px", sm: "16px" },
              bgcolor: item.dark ? "#17243D" : "#FFFFFF",
              border: item.dark ? "none" : "1px solid #E8ECF2",
              boxShadow: "0 4px 18px rgba(23,36,61,0.04)",
              transition: "all 0.25s ease",
              "&:hover": {
                transform: { sm: "translateY(-3px)" },
                boxShadow: "0 9px 24px rgba(23,36,61,0.09)",
              },
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
                mb: { xs: 1.2, sm: 2 },
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: 11, sm: 12 },
                  fontWeight: 700,
                  color: item.dark ? "#FFFFFF" : "#718096",
                }}
              >
                {item.title}
              </Typography>

              <Box
                sx={{
                  width: { xs: 34, sm: 40 },
                  height: { xs: 34, sm: 40 },
                  flexShrink: 0,
                  borderRadius: { xs: "10px", sm: "12px" },
                  bgcolor: item.dark
                    ? "rgba(221,190,112,0.15)"
                    : `${item.color}15`,
                  color: item.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={19} />
              </Box>
            </Box>

            <Typography
              sx={{
                fontSize: { xs: 25, sm: 27, md: 29 },
                fontWeight: 800,
                lineHeight: 1.2,
                color: item.dark ? "#FFFFFF" : "#17243D",
              }}
            >
              {item.value}
            </Typography>

            <Typography
              sx={{
                mt: 0.8,
                fontSize: { xs: 10, sm: 11 },
                color: item.dark ? "#C3CBD8" : "#94A0B2",
              }}
            >
              {item.subtitle}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
};

export default UsersStats;
