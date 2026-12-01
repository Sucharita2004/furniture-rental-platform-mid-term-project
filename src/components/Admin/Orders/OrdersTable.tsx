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

export interface AdminOrder {
  id: string;
  customer: string;
  furniture: string;
  orderDate: string;
  rentalPeriod: string;
  total: number;
  status: "Pending" | "Confirmed" | "Active" | "Completed" | "Cancelled";
}

interface OrdersTableProps {
  orders: AdminOrder[];
}

const OrdersTable = ({ orders }: OrdersTableProps) => {
  const statusStyles: Record<string, { bg: string; color: string }> = {
    Pending: { bg: "#FFF1D6", color: "#A66A00" },
    Confirmed: { bg: "#E6EDFC", color: "#3158A6" },
    Active: { bg: "#E1F2E8", color: "#28764D" },
    Completed: { bg: "#E1F2E8", color: "#28764D" },
    Cancelled: { bg: "#FBE7E7", color: "#B42318" },
  };

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        bgcolor: "#FFFFFF",
        border: "1px solid #E8EAF0",
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <Box sx={{ p: 2.5 }}>
        <Typography
          component="h2"
          sx={{ fontSize: 18, fontWeight: 800, color: "#17243D" }}
        >
          All Orders
        </Typography>

        <Typography
          component="p"
          sx={{ mt: 0.5, fontSize: 13, color: "#7B8495" }}
        >
          {orders.length} orders found
        </Typography>
      </Box>

      <TableContainer sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 950 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: "#F8F9FC" }}>
              {[
                "Order ID",
                "Customer",
                "Furniture",
                "Order Date",
                "Rental Period",
                "Total",
                "Status",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#7B8495",
                    whiteSpace: "nowrap",
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <TableRow hover key={order.id}>
                  <TableCell
                    sx={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#17243D",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {order.id}
                  </TableCell>

                  <TableCell sx={{ fontSize: 13, whiteSpace: "nowrap" }}>
                    {order.customer}
                  </TableCell>

                  <TableCell sx={{ fontSize: 13, whiteSpace: "nowrap" }}>
                    {order.furniture}
                  </TableCell>

                  <TableCell sx={{ fontSize: 13, whiteSpace: "nowrap" }}>
                    {order.orderDate}
                  </TableCell>

                  <TableCell sx={{ fontSize: 13, whiteSpace: "nowrap" }}>
                    {order.rentalPeriod}
                  </TableCell>

                  <TableCell
                    sx={{
                      fontSize: 13,
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                    }}
                  >
                    ₹{order.total.toLocaleString("en-IN")}
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={order.status}
                      sx={{
                        bgcolor: statusStyles[order.status].bg,
                        color: statusStyles[order.status].color,
                        fontSize: 11,
                        fontWeight: 700,
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                  <Typography
                    component="p"
                    sx={{ color: "#7B8495", fontSize: 14 }}
                  >
                    No orders found.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default OrdersTable;