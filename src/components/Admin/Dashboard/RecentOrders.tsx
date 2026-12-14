import { useEffect, useMemo } from "react";

import {
  Box,
  Chip,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import { FiArrowUpRight, FiShoppingBag, FiArrowRight } from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import { getAllOrdersThunk } from "../../../store/slice/user/order.slice";

import type { OrderWithItems } from "../../../types/interface/User/Order.interface";

const statusColors: Record<
  string,
  { bg: string; color: string; border: string; dot: string; label: string }
> = {
  fulfilled: {
    bg: "#EAF0FA",
    color: "#365A91",
    border: "#D6E0F1",
    dot: "#6886C5",
    label: "Completed",
  },
  completed: {
    bg: "#EAF0FA",
    color: "#365A91",
    border: "#D6E0F1",
    dot: "#6886C5",
    label: "Completed",
  },
  active: {
    bg: "#E8F5ED",
    color: "#28764D",
    border: "#CDE8D7",
    dot: "#39946A",
    label: "Active",
  },
  pending: {
    bg: "#FFF5E2",
    color: "#A66A00",
    border: "#F2E1BC",
    dot: "#D99A42",
    label: "Pending",
  },
  cancelled: {
    bg: "#FDECEC",
    color: "#D14343",
    border: "#F5CCCC",
    dot: "#D14343",
    label: "Cancelled",
  },
};

const getStatusStyle = (status: string) => {
  return (
    statusColors[status?.toLowerCase()] || {
      bg: "#EEF1F5",
      color: "#64748B",
      border: "#DCE1E9",
      dot: "#8490A3",
      label: status || "Unknown",
    }
  );
};

const RecentOrders = () => {
  const dispatch = useAppDispatch();

  const { orders, isLoading } = useAppSelector((state) => state.order);

  useEffect(() => {
    dispatch(
      getAllOrdersThunk({
        page: 1,
        limit: 4,
      }),
    );
  }, [dispatch]);

  const recentOrders = useMemo(() => {
    return [...orders]
      .sort(
        (a, b) =>
          new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime(),
      )
      .slice(0, 4);
  }, [orders]);

  const getFurnitureName = (order: OrderWithItems) => {
    if (!order.items?.length) return "No items";

    const firstName = order.items[0].furnitureName;

    if (order.items.length === 1) return firstName;

    return `${firstName} +${order.items.length - 1} more`;
  };

  const formatAmount = (amount: number) => {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
  };

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        bgcolor: "#FFFFFF",
        border: "1px solid #EAE7DE",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 8px 25px rgba(23,36,61,0.035)",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: { xs: 2, sm: 2.5 },
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              width: 45,
              height: 45,
              flexShrink: 0,
              borderRadius: "14px",
              bgcolor: "#17243D",
              color: "#E5C46B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 5px 12px rgba(23,36,61,0.13)",
            }}
          >
            <FiShoppingBag size={19} />
          </Box>

          <Box>
            <Typography
              component="h2"
              sx={{
                fontSize: 16,
                fontWeight: 850,
                color: "#17243D",
              }}
            >
              Recent Orders
            </Typography>

            <Typography
              sx={{
                mt: 0.4,
                fontSize: 11,
                color: "#9299A6",
              }}
            >
              Latest furniture rental bookings
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            px: 1.2,
            py: 0.65,
            borderRadius: "8px",
            bgcolor: "#F8F3E8",
            border: "1px solid #EFE3C9",
          }}
        >
          <Typography
            sx={{
              color: "#9A7734",
              fontSize: 9,
              fontWeight: 850,
              letterSpacing: 0.8,
            }}
          >
            LATEST {recentOrders.length} ORDERS
          </Typography>
        </Box>
      </Box>

      {/* Table */}
      <TableContainer
        sx={{
          width: "100%",
          overflowX: "auto",
        }}
      >
        <Table
          sx={{
            minWidth: 590,
            borderCollapse: "separate",
            borderSpacing: 0,
          }}
        >
          <TableHead>
            <TableRow sx={{ bgcolor: "#F7F6F2" }}>
              {["Order ID", "Customer", "Furniture", "Amount", "Status"].map(
                (heading) => (
                  <TableCell
                    key={heading}
                    sx={{
                      py: 1.7,
                      px: 2,
                      borderBottom: "1px solid #ECEAE3",
                      color: "#858D9A",
                      fontSize: 9,
                      fontWeight: 850,
                      letterSpacing: 0.8,
                      textTransform: "uppercase",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {heading}
                  </TableCell>
                ),
              )}
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  <CircularProgress
                    size={26}
                    sx={{ my: 4, color: "#B18C43" }}
                  />
                </TableCell>
              </TableRow>
            ) : recentOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  <Box sx={{ py: 5 }}>
                    <FiShoppingBag size={30} color="#9299A6" />

                    <Typography
                      sx={{
                        mt: 1,
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#64748B",
                      }}
                    >
                      No orders found
                    </Typography>

                    <Typography
                      sx={{
                        mt: 0.5,
                        fontSize: 11,
                        color: "#9299A6",
                      }}
                    >
                      Customer bookings will appear here.
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              recentOrders.map((order, index) => {
                const status = getStatusStyle(order.orderStatus);

                return (
                  <TableRow
                    key={order.$id}
                    sx={{
                      transition: "background-color 0.2s ease",
                      "&:hover": {
                        bgcolor: "#FBF9F3",
                      },
                      "&:last-child td": {
                        borderBottom: 0,
                      },
                    }}
                  >
                    <TableCell
                      sx={{
                        px: 2,
                        py: 2.1,
                        borderBottom: "1px solid #F0EFEA",
                      }}
                    >
                      <Box display="flex" alignItems="center" gap={1}>
                        <Box
                          sx={{
                            width: 25,
                            height: 25,
                            display: "grid",
                            placeItems: "center",
                            borderRadius: "7px",
                            bgcolor: "#F5F0E5",
                            color: "#A47B2E",
                            fontSize: 9,
                            fontWeight: 850,
                          }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </Box>

                        <Typography
                          sx={{
                            color: "#A17B30",
                            fontSize: 11,
                            fontWeight: 850,
                            whiteSpace: "nowrap",
                          }}
                        >
                          #{order.$id}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell
                      sx={{
                        px: 2,
                        py: 2.1,
                        borderBottom: "1px solid #F0EFEA",
                        color: "#17243D",
                        fontSize: 11,
                        fontWeight: 750,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {order.userName || "Unknown Customer"}
                    </TableCell>

                    <TableCell
                      sx={{
                        px: 2,
                        py: 2.1,
                        borderBottom: "1px solid #F0EFEA",
                        color: "#737D8D",
                        fontSize: 11,
                        fontWeight: 550,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {getFurnitureName(order)}
                    </TableCell>

                    <TableCell
                      sx={{
                        px: 2,
                        py: 2.1,
                        borderBottom: "1px solid #F0EFEA",
                        color: "#17243D",
                        fontSize: 12,
                        fontWeight: 850,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {formatAmount(order.totalAmount)}
                    </TableCell>

                    <TableCell
                      sx={{
                        px: 2,
                        py: 2.1,
                        borderBottom: "1px solid #F0EFEA",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <Chip
                        icon={
                          <Box
                            component="span"
                            sx={{
                              width: 6,
                              height: 6,
                              borderRadius: "50%",
                              bgcolor: status.dot,
                              ml: 1,
                            }}
                          />
                        }
                        label={status.label}
                        size="small"
                        sx={{
                          height: 25,
                          borderRadius: "7px",
                          bgcolor: status.bg,
                          color: status.color,
                          border: `1px solid ${status.border}`,
                          "& .MuiChip-label": {
                            px: 1,
                            fontSize: 9,
                            fontWeight: 850,
                          },
                          "& .MuiChip-icon": {
                            mr: -0.3,
                          },
                        }}
                      />
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Footer */}
      <Box
        sx={{
          px: 2.5,
          py: 1.6,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
          bgcolor: "#FBFAF7",
          borderTop: "1px solid #F0EFEA",
        }}
      >
        <Typography sx={{ fontSize: 10, color: "#9299A6" }}>
          Showing latest {recentOrders.length} booking records
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.6,
            color: "#A47B2E",
          }}
        >
          <FiArrowUpRight size={13} />

          <Typography sx={{ fontSize: 10, fontWeight: 800 }}>
            Recent activity
          </Typography>

          <FiArrowRight size={12} />
        </Box>
      </Box>
    </Box>
  );
};

export default RecentOrders;
