
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  FiArrowUpRight,
  FiCalendar,
  FiClock,
  FiLayers,
  FiPackage,
  FiPlus,
  FiX,
} from "react-icons/fi";

import type {
  CreateOrderPayload,
  OrderWithItems,
} from "../../../types/interface/User/Order.interface";

import CreateOrderRow from "./CreateOrderRow";

interface OrdersTableProps {
  orders: OrderWithItems[];
  isLoading: boolean;
  page: number;
  rowsPerPage: number;
  total: number;
  createRowOpen: boolean;
  isSubmitting: boolean;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (value: number) => void;
  onViewOrder: (order: OrderWithItems) => void;
  onCreateOrder: (payload: CreateOrderPayload) => void;
  onCancelCreate: () => void;
}

// Format Date
const formatDate = (date: string) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};

const getStatusColor = (status: string) => {
  switch (status?.toLowerCase()) {
    case "fulfilled":
    case "completed":
    case "paid":
      return {
        color: "#16845B",
        bg: "#E6F5EE",
      };

    case "pending":
      return {
        color: "#B7791F",
        bg: "#FFF5DF",
      };

    case "cancelled":
    case "failed":
      return {
        color: "#D14343",
        bg: "#FDECEC",
      };

    default:
      return {
        color: "#64748B",
        bg: "#EEF1F5",
      };
  }
};

const StatusChip = ({ status }: { status: string }) => {
  const style = getStatusColor(status);

  return (
    <Chip
      label={status || "Unknown"}
      size="small"
      sx={{
        height: 25,
        fontSize: 11,
        fontWeight: 700,
        textTransform: "capitalize",
        color: style.color,
        bgcolor: style.bg,
        borderRadius: 1.5,
      }}
    />
  );
};

const OrdersTable = ({
  orders,
  isLoading,
  page,
  rowsPerPage,
  total,
  createRowOpen,
  isSubmitting,
  onPageChange,
  onRowsPerPageChange,
  onViewOrder,
  onCreateOrder,
  onCancelCreate,
}: OrdersTableProps) => {
  const getRentalPeriod = (order: OrderWithItems) => {
    const firstItem = order.items?.[0];

    if (!firstItem) return "N/A";

    return `${formatDate(firstItem.rentalStartDate)} - ${formatDate(
      firstItem.rentalEndDate
    )}`;
  };

  const getFurnitureNames = (order: OrderWithItems) => {
    if (!order.items?.length) return "No items";

    const firstName = order.items[0].furnitureName;

    if (order.items.length === 1) return firstName;

    return `${firstName} +${order.items.length - 1} more`;
  };

  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>
      {/* Inline Create Order */}
      {createRowOpen && (
        <Box
          sx={{
            mb: 3,
            p: { xs: 2, sm: 2.5 },
            border: "1px solid #E5C46B",
            borderRadius: 2.5,
            bgcolor: "#FFFCF4",
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ mb: 2 }}
          >
            <Stack direction="row" alignItems="center" spacing={1}>
              <FiPlus color="#B18C43" size={18} />

              <Typography
                sx={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: "#17243D",
                }}
              >
                Create New Order
              </Typography>
            </Stack>

            <IconButton
              size="small"
              onClick={onCancelCreate}
              disabled={isSubmitting}
            >
              <FiX />
            </IconButton>
          </Stack>

          <CreateOrderRow
            isSubmitting={isSubmitting}
            onSave={onCreateOrder}
            onCancel={onCancelCreate}
          />
        </Box>
      )}

      {/* Mobile Cards */}
      <Box
        sx={{
          display: { xs: "block", lg: "none" },
        }}
      >
        {isLoading ? (
          <Stack alignItems="center" py={6}>
            <CircularProgress size={28} />
          </Stack>
        ) : orders.length === 0 ? (
          <Box
            sx={{
              py: 6,
              textAlign: "center",
              color: "#8490A3",
            }}
          >
            <FiPackage size={32} />

            <Typography sx={{ mt: 1, fontWeight: 700 }}>
              No orders found
            </Typography>
          </Box>
        ) : (
          <Stack spacing={2}>
            {orders.map((order) => (
              <Box
                key={order.$id}
                sx={{
                  p: 2,
                  border: "1px solid #E8EAF0",
                  borderRadius: 2.5,
                  bgcolor: "#FFFFFF",
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  spacing={1}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontSize: 12,
                        color: "#8490A3",
                        fontWeight: 600,
                      }}
                    >
                      ORDER ID
                    </Typography>

                    <Typography
                      sx={{
                        mt: 0.5,
                        fontSize: 13,
                        fontWeight: 800,
                        color: "#17243D",
                        overflowWrap: "anywhere",
                      }}
                    >
                      #{order.$id}
                    </Typography>
                  </Box>

                  <StatusChip status={order.orderStatus} />
                </Stack>

                <Divider sx={{ my: 1.8 }} />

                <Stack spacing={1.5}>
                  {/* Customer */}
                  <Box>
                    <Typography sx={{ fontSize: 11, color: "#8490A3" }}>
                      CUSTOMER
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: "#17243D",
                      }}
                    >
                      {order.userName || "Unknown Customer"}
                    </Typography>
                  </Box>

                  {/* Furniture */}
                  <Box>
                    <Typography sx={{ fontSize: 11, color: "#8490A3" }}>
                      FURNITURE
                    </Typography>

                    <Stack direction="row" alignItems="center" spacing={1}>
                      <FiPackage color="#B18C43" />

                      <Typography
                        sx={{
                          fontSize: 13,
                          color: "#344054",
                        }}
                      >
                        {getFurnitureNames(order)}
                      </Typography>
                    </Stack>
                  </Box>

                  {/* Rental Period and Total */}
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    spacing={1}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography sx={{ fontSize: 11, color: "#8490A3" }}>
                        RENTAL PERIOD
                      </Typography>

                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={0.7}
                      >
                        <FiCalendar size={13} color="#B18C43" />

                        <Typography
                          sx={{
                            fontSize: 12,
                            overflowWrap: "anywhere",
                          }}
                        >
                          {getRentalPeriod(order)}
                        </Typography>
                      </Stack>
                    </Box>

                    <Box>
                      <Typography sx={{ fontSize: 11, color: "#8490A3" }}>
                        TOTAL
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: 15,
                          fontWeight: 800,
                          color: "#17243D",
                        }}
                      >
                        ₹
                        {Number(order.totalAmount || 0).toLocaleString(
                          "en-IN"
                        )}
                      </Typography>
                    </Box>
                  </Stack>

                  {/* Payment and Action */}
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Box>
                      <Typography sx={{ fontSize: 11, color: "#8490A3" }}>
                        PAYMENT
                      </Typography>

                      <StatusChip status={order.paymentStatus} />
                    </Box>

                    <Button
                      onClick={() => onViewOrder(order)}
                      endIcon={<FiArrowUpRight />}
                      size="small"
                      sx={{
                        color: "#17243D",
                        fontWeight: 700,
                        textTransform: "none",
                      }}
                    >
                      View Details
                    </Button>
                  </Stack>
                </Stack>
              </Box>
            ))}
          </Stack>
        )}
      </Box>

      {/* Desktop Table */}
      <TableContainer
        sx={{
          display: { xs: "none", lg: "block" },
          overflowX: "auto",
          border: "1px solid #E8EAF0",
          borderRadius: 2.5,
        }}
      >
        <Table sx={{ minWidth: 850 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: "#F7F8FA" }}>
              {[
                "ORDER ID",
                "CUSTOMER",
                "FURNITURE",
                "RENTAL PERIOD",
                "AMOUNT",
                "ORDER STATUS",
                "PAYMENT",
                "ACTION",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{
                    fontSize: 11,
                    fontWeight: 800,
                    color: "#8490A3",
                    whiteSpace: "nowrap",
                    borderBottom: "1px solid #E8EAF0",
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <CircularProgress size={28} sx={{ my: 4 }} />
                </TableCell>
              </TableRow>
            ) : orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <Stack alignItems="center" py={5}>
                    <FiPackage size={30} color="#8490A3" />

                    <Typography
                      sx={{
                        mt: 1,
                        fontWeight: 700,
                        color: "#64748B",
                      }}
                    >
                      No orders found
                    </Typography>
                  </Stack>
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow
                  key={order.$id}
                  hover
                  sx={{
                    "&:hover": {
                      bgcolor: "#FAFBFD",
                    },
                  }}
                >
                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 12,
                        fontWeight: 800,
                        color: "#17243D",
                      }}
                    >
                      #{order.$id}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#17243D",
                      }}
                    >
                      {order.userName || "Unknown"}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <FiLayers color="#B18C43" />

                      <Typography
                        sx={{
                          fontSize: 12,
                          color: "#475467",
                        }}
                      >
                        {getFurnitureNames(order)}
                      </Typography>
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={0.7}
                    >
                      <FiClock size={14} color="#B18C43" />

                      <Typography
                        sx={{
                          fontSize: 11,
                          color: "#475467",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {getRentalPeriod(order)}
                      </Typography>
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 800,
                        color: "#17243D",
                      }}
                    >
                      ₹
                      {Number(order.totalAmount || 0).toLocaleString(
                        "en-IN"
                      )}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <StatusChip status={order.orderStatus} />
                  </TableCell>

                  <TableCell>
                    <StatusChip status={order.paymentStatus} />
                  </TableCell>

                  <TableCell>
                    <Tooltip title="View order details">
                      <IconButton
                        onClick={() => onViewOrder(order)}
                        size="small"
                        sx={{
                          color: "#17243D",
                          bgcolor: "#F0F2F6",
                          "&:hover": {
                            bgcolor: "#E5C46B",
                          },
                        }}
                      >
                        <FiArrowUpRight size={16} />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <TablePagination
        component="div"
        count={total}
        page={page}
        onPageChange={(_, newPage) => onPageChange(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(event) =>
          onRowsPerPageChange(Number(event.target.value))
        }
        rowsPerPageOptions={[5, 10, 15, 20]}
        sx={{
          mt: 1,
          "& .MuiTablePagination-toolbar": {
            px: { xs: 0, sm: 2 },
            flexWrap: "wrap",
            justifyContent: { xs: "center", sm: "flex-end" },
          },
          "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
            fontSize: 12,
            color: "#64748B",
          },
        }}
      />
    </Box>
  );
};

export default OrdersTable;
