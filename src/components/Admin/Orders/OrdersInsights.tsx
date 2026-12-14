
import { Box, Paper, Stack, Tooltip, Typography } from "@mui/material";

import {
  FiActivity,
  FiCheck,
  FiClock,
  FiX,
} from "react-icons/fi";

import type { ReactNode } from "react";

import { useAppSelector } from "../../../hooks/useRedux";

interface OrderInsight {
  label: string;
  count: number;
  value: number;
  color: string;
}

const SERIF_FONT = '"Playfair Display", "Cormorant Garamond", Georgia, serif';
const SANS_FONT = '"Plus Jakarta Sans", "Inter", sans-serif';

const getStatusPalette = (
  label: string
): {
  icon: ReactNode;
  cardBg: string;
  cardBorder: string;
  iconBg: string;
  accentColor: string;
  trackBg: string;
} => {
  const key = label.toLowerCase();

  if (key === "completed") {
    return {
      icon: <FiCheck size={14} />,
      cardBg: "linear-gradient(145deg, #F2FBF6 0%, #E3F6EC 100%)",
      cardBorder: "#B8E6CE",
      iconBg: "#15803D",
      accentColor: "#15803D",
      trackBg: "#CBEAD9",
    };
  }

  if (key === "active") {
    return {
      icon: <FiActivity size={14} />,
      cardBg: "linear-gradient(145deg, #F2F7FF 0%, #E3EEFF 100%)",
      cardBorder: "#BBD5FE",
      iconBg: "#1D4ED8",
      accentColor: "#1D4ED8",
      trackBg: "#C9DDFD",
    };
  }

  if (key === "pending") {
    return {
      icon: <FiClock size={14} />,
      cardBg: "linear-gradient(145deg, #FFFBF0 0%, #FDF0D5 100%)",
      cardBorder: "#F3D399",
      iconBg: "#B45309",
      accentColor: "#B45309",
      trackBg: "#F6DFB3",
    };
  }

  return {
    icon: <FiX size={14} />,
    cardBg: "linear-gradient(145deg, #FFF5F5 0%, #FDE6E6 100%)",
    cardBorder: "#F7BABA",
    iconBg: "#B91C1C",
    accentColor: "#B91C1C",
    trackBg: "#F7CACA",
  };
};

const OrdersInsights = () => {
  const { orders, total } = useAppSelector((state) => state.order);

  const statuses = [
    { label: "Completed", color: "#15803D" },
    { label: "Active", color: "#1D4ED8" },
    { label: "Pending", color: "#B45309" },
    { label: "Cancelled", color: "#B91C1C" },
  ];

  const insights: OrderInsight[] = statuses.map((status) => {
    const count = orders.filter((order) => {
      const orderStatus = order.orderStatus?.toLowerCase();

      if (status.label === "Completed") {
        return (
          orderStatus === "fulfilled" ||
          orderStatus === "completed"
        );
      }

      return orderStatus === status.label.toLowerCase();
    }).length;

    return {
      ...status,
      count,
      value:
        total > 0
          ? Math.round((count / total) * 100)
          : 0,
    };
  });

  const completedItem = insights.find(
    (item) => item.label.toLowerCase() === "completed"
  );

  const completionRate = completedItem?.value ?? 0;
  const hasAnyOrders = insights.some((item) => item.count > 0);

  return (
    <Paper
      elevation={0}
      sx={{
        fontFamily: SANS_FONT,
        borderRadius: "18px",
        border: "1px solid #E2D8C8",
        bgcolor: "#FCFBF9",
        overflow: "hidden",
        boxShadow: "0 4px 18px -6px rgba(41, 33, 27, 0.07)",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "295px minmax(0, 1fr)",
          },
        }}
      >
        {/* LEFT COLUMN */}
        <Box
          sx={{
            p: { xs: 2.5, sm: 3.25 },
            background:
              "linear-gradient(160deg, #F7F0E4 0%, #EDE1CE 100%)",
            borderRight: {
              xs: "none",
              lg: "1px solid #DFD2BC",
            },
            borderBottom: {
              xs: "1px solid #DFD2BC",
              lg: "none",
            },
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Box
              sx={{
                display: "inline-block",
                px: 1.25,
                py: 0.4,
                borderRadius: "6px",
                bgcolor: "#B47B2B",
                color: "#FFFFFF",
                fontSize: "0.66rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Fulfillment Overview
            </Box>

            <Typography
              sx={{
                fontFamily: SERIF_FONT,
                fontSize: {
                  xs: "1.5rem",
                  sm: "1.72rem",
                },
                fontWeight: 700,
                color: "#1E1915",
                lineHeight: 1.2,
                mt: 1.25,
              }}
            >
              Booking Insights
            </Typography>

            <Box
              sx={{
                width: 42,
                height: "2.5px",
                bgcolor: "#B47B2B",
                borderRadius: "2px",
                mt: 1.4,
                mb: 1.75,
              }}
            />

            <Typography
              sx={{
                fontFamily: SANS_FONT,
                fontSize: "0.8rem",
                color: "#574C41",
                lineHeight: 1.6,
              }}
            >
              Real-time distribution of customer furniture rentals
              across every fulfillment stage.
            </Typography>
          </Box>

          {/* HIGHLIGHT METRICS */}
          <Box
            sx={{
              mt: { xs: 2.5, lg: 3 },
              p: 1.75,
              borderRadius: "12px",
              bgcolor: "rgba(255, 255, 255, 0.72)",
              border: "1px solid #DFD2BC",
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontFamily: SERIF_FONT,
                  fontSize: "2.1rem",
                  fontWeight: 700,
                  color: "#1E1915",
                  lineHeight: 1,
                }}
              >
                {completionRate}%
              </Typography>

              <Typography
                sx={{
                  fontFamily: SANS_FONT,
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: "#736557",
                  mt: 0.6,
                }}
              >
                Fulfillment Rate
              </Typography>
            </Box>

            <Box sx={{ textAlign: "right" }}>
              <Typography
                sx={{
                  fontFamily: SERIF_FONT,
                  fontSize: "1.45rem",
                  fontWeight: 700,
                  color: "#9A631A",
                  lineHeight: 1,
                }}
              >
                {total}
              </Typography>

              <Typography
                sx={{
                  fontFamily: SANS_FONT,
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: "#736557",
                  mt: 0.6,
                }}
              >
                Total Orders
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* RIGHT COLUMN */}
        <Box
          sx={{
            p: { xs: 2.25, sm: 3 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            bgcolor: "#FCFBF9",
          }}
        >
          {/* PROPORTIONAL BAR */}
          <Box sx={{ mb: 2.5 }}>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              sx={{ mb: 1 }}
            >
              <Typography
                sx={{
                  fontFamily: SANS_FONT,
                  fontSize: "0.76rem",
                  fontWeight: 700,
                  color: "#3D352E",
                  letterSpacing: "0.03em",
                }}
              >
                Order Stage Distribution
              </Typography>

              <Box
                sx={{
                  px: 1.1,
                  py: 0.25,
                  borderRadius: "999px",
                  bgcolor: "#F3ECE0",
                  color: "#8C5A19",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                }}
              >
                Live Breakdown
              </Box>
            </Stack>

            <Box
              sx={{
                height: 10,
                width: "100%",
                borderRadius: "999px",
                bgcolor: "#EFEAE1",
                border: "1px solid #E2D8C8",
                p: "2px",
                display: "flex",
                gap: hasAnyOrders ? "3px" : 0,
                overflow: "hidden",
              }}
            >
              {hasAnyOrders ? (
                insights.map((item) => {
                  const palette = getStatusPalette(item.label);

                  return item.value > 0 ? (
                    <Tooltip
                      key={item.label}
                      title={`${item.label}: ${item.count} (${item.value}%)`}
                      arrow
                      placement="top"
                    >
                      <Box
                        sx={{
                          width: `${item.value}%`,
                          height: "100%",
                          bgcolor: palette.accentColor,
                          borderRadius: "999px",
                          transition: "width 0.35s ease",
                          cursor: "pointer",
                        }}
                      />
                    </Tooltip>
                  ) : null;
                })
              ) : (
                <Box
                  sx={{
                    width: "100%",
                    height: "100%",
                    bgcolor: "#D8CFC0",
                    borderRadius: "999px",
                  }}
                />
              )}
            </Box>
          </Box>

          {/* STATUS CARDS */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
              },
              gap: 1.75,
            }}
          >
            {insights.map((item) => {
              const palette = getStatusPalette(item.label);

              return (
                <Box
                  key={item.label}
                  sx={{
                    p: 2,
                    borderRadius: "14px",
                    background: palette.cardBg,
                    border: `1px solid ${palette.cardBorder}`,
                    transition:
                      "transform 0.2s ease, box-shadow 0.2s ease",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow:
                        "0 8px 20px -6px rgba(30, 25, 21, 0.1)",
                    },
                  }}
                >
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1}
                    >
                      <Box
                        sx={{
                          width: 28,
                          height: 28,
                          borderRadius: "8px",
                          bgcolor: palette.iconBg,
                          color: "#FFFFFF",
                          display: "grid",
                          placeItems: "center",
                        }}
                      >
                        {palette.icon}
                      </Box>

                      <Typography
                        sx={{
                          fontFamily: SANS_FONT,
                          fontSize: "0.84rem",
                          fontWeight: 700,
                          color: "#1E1915",
                        }}
                      >
                        {item.label}
                      </Typography>
                    </Stack>

                    <Typography
                      sx={{
                        fontFamily: SERIF_FONT,
                        fontSize: "1.25rem",
                        fontWeight: 700,
                        color: palette.accentColor,
                      }}
                    >
                      {item.value}%
                    </Typography>
                  </Stack>

                  {/* PROGRESS TRACK */}
                  <Box
                    sx={{
                      mt: 1.5,
                      mb: 1.1,
                      height: 6,
                      width: "100%",
                      borderRadius: "999px",
                      bgcolor: palette.trackBg,
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      sx={{
                        width: `${item.value}%`,
                        height: "100%",
                        bgcolor: palette.accentColor,
                        borderRadius: "999px",
                        transition: "width 0.35s ease",
                      }}
                    />
                  </Box>

                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Typography
                      sx={{
                        fontFamily: SANS_FONT,
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        color: "#5C5349",
                      }}
                    >
                      Share of total
                    </Typography>

                    <Box
                      sx={{
                        px: 1,
                        py: 0.2,
                        borderRadius: "6px",
                        bgcolor: "rgba(255, 255, 255, 0.8)",
                        border: `1px solid ${palette.cardBorder}`,
                        fontFamily: SANS_FONT,
                        fontSize: "0.73rem",
                        fontWeight: 700,
                        color: palette.accentColor,
                      }}
                    >
                      {item.count}{" "}
                      {item.count === 1 ? "order" : "orders"}
                    </Box>
                  </Stack>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
    </Paper>
  );
};

export default OrdersInsights;
