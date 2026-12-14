
import { Box, Paper, Stack, Typography } from "@mui/material";
import {
  FiShoppingBag,
  FiCheckCircle,
  FiClock,
  FiDollarSign,
} from "react-icons/fi";

import { useAppSelector } from "../../../hooks/useRedux";

const OrdersStats = () => {
  const { orders, total } = useAppSelector((state) => state.order);

  const completedOrders = orders.filter(
    (order) => order.orderStatus === "fulfilled"
  ).length;

  const pendingOrders = orders.filter(
    (order) => order.paymentStatus === "Pending"
  ).length;

  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.totalAmount || 0),
    0
  );

  const stats = [
    {
      title: "Total Orders",
      value: total,
      description: "All customer orders",
      icon: <FiShoppingBag />,
      color: "#2563EB",
      bg: "#DBEAFE",
    },
    {
      title: "Completed Orders",
      value: completedOrders,
      description: "Fulfilled orders",
      icon: <FiCheckCircle />,
      color: "#15803D",
      bg: "#DCFCE7",
    },
    {
      title: "Pending Payments",
      value: pendingOrders,
      description: "Awaiting payment",
      icon: <FiClock />,
      color: "#B45309",
      bg: "#FEF3C7",
    },
    {
      title: "Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      description: "Current loaded orders",
      icon: <FiDollarSign />,
      color: "#7C3AED",
      bg: "#EDE9FE",
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(4, minmax(0, 1fr))",
        },
        gap: { xs: 1.5, sm: 2.25 },
      }}
    >
      {stats.map((item) => (
        <Paper
          key={item.title}
          elevation={0}
          sx={{
            position: "relative",
            p: { xs: 2.1, sm: 2.4 },
            borderRadius: "18px",
            background: `linear-gradient(145deg, #FFFFFF 35%, ${item.bg} 100%)`,
            border: "1px solid #E2E8F0",
            borderTop: `3.5px solid ${item.color}`,
            boxShadow: "0 4px 16px -4px rgba(15, 23, 42, 0.06)",
            transition: "all 0.24s cubic-bezier(0.22, 1, 0.36, 1)",
            "&:hover": {
              transform: "translateY(-4px)",
              borderColor: item.color,
              boxShadow: "0 14px 28px -8px rgba(15, 23, 42, 0.12)",
            },
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            spacing={1.5}
          >
            <Typography
              sx={{
                fontSize: "0.75rem",
                fontWeight: 700,
                color: "#475569",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              {item.title}
            </Typography>

            <Box
              sx={{
                width: 42,
                height: 42,
                flexShrink: 0,
                borderRadius: "12px",
                bgcolor: item.color,
                color: "#FFFFFF",
                boxShadow: `0 6px 14px -3px ${item.bg}`,
                display: "grid",
                placeItems: "center",
                fontSize: 19,
              }}
            >
              {item.icon}
            </Box>
          </Stack>

          <Typography
            sx={{
              mt: 1.5,
              color: "#0F172A",
              fontSize: { xs: "1.55rem", sm: "1.8rem" },
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.025em",
              fontVariantNumeric: "tabular-nums",
              wordBreak: "break-word",
            }}
          >
            {item.value}
          </Typography>

          <Box
            sx={{
              mt: 1.75,
              display: "inline-flex",
              alignItems: "center",
              px: 1.25,
              py: 0.45,
              borderRadius: "8px",
              bgcolor: "rgba(255, 255, 255, 0.78)",
              border: "1px solid rgba(15, 23, 42, 0.06)",
            }}
          >
            <Typography
              sx={{
                color: item.color,
                fontSize: "0.72rem",
                fontWeight: 700,
              }}
            >
              {item.description}
            </Typography>
          </Box>
        </Paper>
      ))}
    </Box>
  );
};

export default OrdersStats;
