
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
    iconColor: "#A47B2E",
    accent: "#DDBE70",
    number: "01",
    label: "REVENUE",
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
    label: "ORDERS",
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
    label: "CUSTOMERS",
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
    label: "COLLECTION",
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
        gap: { xs: 1.8, md: 2.2 },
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
            borderRadius: "19px",
            border: "1px solid #EAE7DE",
            bgcolor: "#FFFFFF",
            transition: "transform 0.25s ease, box-shadow 0.25s ease",
            "&:hover": {
              transform: "translateY(-5px)",
              boxShadow: "0 16px 32px rgba(23,36,61,0.09)",
              borderColor: stat.accent,
            },
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: 4,
              bgcolor: stat.accent,
            },
            "&::after": {
              content: '""',
              position: "absolute",
              width: 115,
              height: 115,
              borderRadius: "50%",
              border: `1px solid ${stat.accent}30`,
              right: -55,
              bottom: -65,
              pointerEvents: "none",
            },
          }}
        >
          <CardContent
            sx={{
              position: "relative",
              zIndex: 1,
              p: { xs: 2.2, md: 2.5 },
              "&:last-child": { pb: { xs: 2.2, md: 2.5 } },
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2.8,
              }}
            >
              <Avatar
                sx={{
                  width: 47,
                  height: 47,
                  borderRadius: "15px",
                  bgcolor: stat.iconBg,
                  color: stat.iconColor,
                  fontSize: 21,
                  border: `1px solid ${stat.accent}35`,
                }}
              >
                {stat.icon}
              </Avatar>

              <Box sx={{ textAlign: "right" }}>
                <Typography
                  sx={{
                    fontSize: 9,
                    fontWeight: 850,
                    letterSpacing: 1.2,
                    color: "#A3A8B1",
                  }}
                >
                  {stat.label}
                </Typography>
                <Typography
                  sx={{
                    mt: 0.2,
                    fontSize: 12,
                    fontWeight: 850,
                    color: "#D7D9DE",
                    letterSpacing: 1,
                  }}
                >
                  {stat.number}
                </Typography>
              </Box>
            </Box>

            <Typography
              sx={{
                color: "#858D9A",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {stat.title}
            </Typography>

            <Typography
              sx={{
                mt: 0.7,
                color: "#17243D",
                fontSize: { xs: 25, md: 27 },
                fontWeight: 900,
                letterSpacing: "-0.8px",
                lineHeight: 1.25,
                overflowWrap: "anywhere",
              }}
            >
              {stat.value}
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.7,
                mt: 2.1,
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
                      px: 0.8,
                      py: 0.45,
                      borderRadius: "7px",
                      bgcolor: "#EAF6EF",
                      color: "#319568",
                    }}
                  >
                    <FiTrendingUp size={11} />
                    <Typography sx={{ fontSize: 10, fontWeight: 850 }}>
                      {stat.change}
                    </Typography>
                  </Box>

                  <Typography
                    sx={{
                      color: "#A0A6B2",
                      fontSize: 10,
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
                      fontSize: 10,
                      fontWeight: 750,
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
