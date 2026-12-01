
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
} from "@mui/material";

import {
  FiDollarSign,
  FiShoppingBag,
  FiUsers,
  FiBox,
  FiArrowUpRight,
  FiTrendingUp,
} from "react-icons/fi";

const stats = [
  {
    title: "Total Revenue",
    value: "₹1,25,000",
    change: "+12.8%",
    description: "from last month",
    icon: <FiDollarSign />,
    iconBg: "#FFF3D9",
    iconColor: "#B58B39",
    accent: "#DDBE70",
    number: "01",
  },
  {
    title: "Total Orders",
    value: "248",
    change: "+8.2%",
    description: "from last month",
    icon: <FiShoppingBag />,
    iconBg: "#E9EFFB",
    iconColor: "#5576B5",
    accent: "#6886C5",
    number: "02",
  },
  {
    title: "Total Users",
    value: "1,240",
    change: "+15.4%",
    description: "from last month",
    icon: <FiUsers />,
    iconBg: "#E5F4EC",
    iconColor: "#39946A",
    accent: "#53A77D",
    number: "03",
  },
  {
    title: "Furniture Items",
    value: "186",
    change: "All categories",
    description: "total listed items",
    icon: <FiBox />,
    iconBg: "#F5EAF3",
    iconColor: "#A36A98",
    accent: "#B77BAA",
    number: "04",
  },
];

const DashboardStats = () => {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(4, minmax(0, 1fr))",
        },
        gap: { xs: 2, md: 2.5 },
        width: "100%",
      }}
    >
      {stats.map((stat) => (
        <Card
          key={stat.title}
          elevation={0}
          sx={{
            position: "relative",
            overflow: "hidden",
            borderRadius: "18px",
            border: "1px solid #ECEEF2",
            bgcolor: "#FFFFFF",
            transition: "all 0.3s ease",

            "&:hover": {
              transform: "translateY(-5px)",
              boxShadow: "0 12px 30px rgba(23,36,61,0.09)",
              borderColor: stat.accent,
            },

            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "4px",
              bgcolor: stat.accent,
            },
          }}
        >
          <CardContent
            sx={{
              p: 2.5,
              "&:last-child": {
                pb: 2.5,
              },
            }}
          >
            {/* Card Top */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Avatar
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: "14px",
                  bgcolor: stat.iconBg,
                  color: stat.iconColor,
                  fontSize: "21px",
                }}
              >
                {stat.icon}
              </Avatar>

              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 800,
                  color: "#D9DCE3",
                  letterSpacing: "1px",
                }}
              >
                {stat.number}
              </Typography>
            </Box>

            {/* Card Content */}
            <Typography
              sx={{
                color: "#818A9A",
                fontSize: "13px",
                fontWeight: 600,
                mb: 1,
              }}
            >
              {stat.title}
            </Typography>

            <Typography
              sx={{
                color: "#17243D",
                fontSize: {
                  xs: "25px",
                  md: "27px",
                },
                fontWeight: 800,
                letterSpacing: "-0.7px",
                lineHeight: 1.3,
              }}
            >
              {stat.value}
            </Typography>

            {/* Card Footer */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 0.7,
                mt: 2,
                flexWrap: "wrap",
              }}
            >
              {stat.number !== "04" ? (
                <>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.4,
                      bgcolor: "#E9F6EF",
                      color: "#319568",
                      borderRadius: "6px",
                      px: 0.8,
                      py: 0.4,
                    }}
                  >
                    <FiTrendingUp size={12} />

                    <Typography
                      sx={{
                        fontSize: "11px",
                        fontWeight: 700,
                      }}
                    >
                      {stat.change}
                    </Typography>
                  </Box>

                  <Typography
                    sx={{
                      color: "#A0A6B2",
                      fontSize: "10px",
                      fontWeight: 400,
                    }}
                  >
                    {stat.description}
                  </Typography>
                </>
              ) : (
                <>
                  <FiArrowUpRight color="#A36A98" size={14} />

                  <Typography
                    sx={{
                      color: "#8B6A85",
                      fontSize: "11px",
                      fontWeight: 600,
                    }}
                  >
                    {stat.change}
                  </Typography>
                </>
              )}
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default DashboardStats;
