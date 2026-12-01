
import {
  Box,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import { FiArrowUpRight, FiShoppingBag } from "react-icons/fi";

const orders = [
  {
    id: "#FR-1001",
    customer: "Aarav Sharma",
    furniture: "Modern Sofa",
    amount: "₹4,500",
    status: "Active",
  },
  {
    id: "#FR-1002",
    customer: "Priya Das",
    furniture: "Queen Bed",
    amount: "₹6,000",
    status: "Pending",
  },
  {
    id: "#FR-1003",
    customer: "Rahul Roy",
    furniture: "Dining Table",
    amount: "₹3,200",
    status: "Completed",
  },
  {
    id: "#FR-1004",
    customer: "Ananya Sen",
    furniture: "Study Desk",
    amount: "₹1,800",
    status: "Active",
  },
];

const statusColors: Record<
  string,
  { bg: string; color: string; border: string }
> = {
  Active: {
    bg: "#E8F5ED",
    color: "#28764D",
    border: "#CDE8D7",
  },
  Pending: {
    bg: "#FFF5E2",
    color: "#A66A00",
    border: "#F2E1BC",
  },
  Completed: {
    bg: "#EAF0FA",
    color: "#365A91",
    border: "#D6E0F1",
  },
};

const RecentOrders = () => {
  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        bgcolor: "#FFFFFF",
        borderRadius: "18px",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: { xs: 1.5, sm: 2.5 },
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
              width: 44,
              height: 44,
              flexShrink: 0,
              borderRadius: "13px",
              bgcolor: "#E9EFFB",
              color: "#3D5C88",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FiShoppingBag size={20} />
          </Box>

          <Box>
            <Typography
              component="h2"
              sx={{
                fontSize: 17,
                fontWeight: 800,
                color: "#17243D",
              }}
            >
              Recent Orders
            </Typography>

            <Typography
              component="p"
              sx={{
                mt: 0.5,
                fontSize: 12,
                color: "#9299A6",
              }}
            >
              Latest furniture rental bookings
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            color: "#A17B30",
            fontSize: 12,
            fontWeight: 700,
            cursor: "pointer",
            transition: "color 0.2s ease",
            "&:hover": {
              color: "#17243D",
            },
          }}
        >
          View all
          <FiArrowUpRight size={15} />
        </Box>
      </Box>

      {/* Orders Table */}
      <TableContainer
        sx={{
          width: "100%",
          overflowX: "auto",
        }}
      >
        <Table
          sx={{
            minWidth: 600,
            borderCollapse: "separate",
            borderSpacing: 0,
          }}
        >
          <TableHead>
            <TableRow
              sx={{
                bgcolor: "#F8F9FC",
              }}
            >
              {[
                "Order ID",
                "Customer",
                "Furniture",
                "Amount",
                "Status",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{
                    py: 1.8,
                    px: 2,
                    borderBottom: "1px solid #ECEEF2",
                    color: "#8B93A1",
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: "0.5px",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {orders.map((order) => (
              <TableRow
                key={order.id}
                sx={{
                  transition: "background-color 0.2s ease",
                  "&:hover": {
                    bgcolor: "#FBFAF6",
                  },
                  "&:last-child td": {
                    borderBottom: 0,
                  },
                }}
              >
                <TableCell
                  sx={{
                    px: 2,
                    py: 2,
                    color: "#A17B30",
                    fontSize: 12,
                    fontWeight: 800,
                    whiteSpace: "nowrap",
                  }}
                >
                  {order.id}
                </TableCell>

                <TableCell
                  sx={{
                    px: 2,
                    py: 2,
                    color: "#17243D",
                    fontSize: 12,
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}
                >
                  {order.customer}
                </TableCell>

                <TableCell
                  sx={{
                    px: 2,
                    py: 2,
                    color: "#737D8D",
                    fontSize: 12,
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                  }}
                >
                  {order.furniture}
                </TableCell>

                <TableCell
                  sx={{
                    px: 2,
                    py: 2,
                    color: "#17243D",
                    fontSize: 12,
                    fontWeight: 800,
                    whiteSpace: "nowrap",
                  }}
                >
                  {order.amount}
                </TableCell>

                <TableCell
                  sx={{
                    px: 2,
                    py: 2,
                    whiteSpace: "nowrap",
                  }}
                >
                  <Chip
                    label={order.status}
                    size="small"
                    sx={{
                      height: 25,
                      borderRadius: "7px",
                      bgcolor: statusColors[order.status].bg,
                      color: statusColors[order.status].color,
                      border: `1px solid ${statusColors[order.status].border}`,
                      "& .MuiChip-label": {
                        px: 1.2,
                        fontSize: 10,
                        fontWeight: 800,
                      },
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default RecentOrders;
