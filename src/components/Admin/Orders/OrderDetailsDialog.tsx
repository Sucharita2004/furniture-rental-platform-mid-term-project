import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

import {
  FiCreditCard,
  FiMapPin,
  FiX,
} from "react-icons/fi";

import type { OrderWithItems } from "../../../types/interface/User/Order.interface";

interface OrderDetailsDialogProps {
  open: boolean;
  order: OrderWithItems | null;
  onClose: () => void;
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const formatDate = (date?: string) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const OrderDetailsDialog = ({
  open,
  order,
  onClose,
}: OrderDetailsDialogProps) => {
  if (!order) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: "18px",
          overflow: "hidden",
        },
      }}
    >
      <DialogTitle
        sx={{
          bgcolor: "#17243D",
          color: "#FFFFFF",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontWeight: 800,
          fontSize: 17,
        }}
      >
        <Box>
          Order Details

          <Typography sx={{ fontSize: 10, color: "#DDBE70", mt: 0.5 }}>
            #{order.$id.slice(-8).toUpperCase()}
          </Typography>
        </Box>

        <IconButton onClick={onClose} size="small" sx={{ color: "#FFFFFF" }}>
          <FiX />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: { xs: 2, sm: 3 } }}>
        <Stack spacing={2.3} sx={{ mt: 1 }}>
          <Box>
            <Typography
              sx={{ fontSize: 10, color: "#929AAA", fontWeight: 700 }}
            >
              CUSTOMER NAME
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                fontSize: 14,
                fontWeight: 800,
                color: "#17243D",
              }}
            >
              {order.userName || "N/A"}
            </Typography>
          </Box>

          <Divider />

          <Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <FiMapPin color="#B58B39" />

              <Typography
                sx={{ fontSize: 11, fontWeight: 800, color: "#17243D" }}
              >
                Delivery Address
              </Typography>
            </Stack>

            <Typography
              sx={{
                mt: 0.8,
                fontSize: 12,
                color: "#647087",
                lineHeight: 1.7,
              }}
            >
              {order.deliveryAddress || "N/A"}
            </Typography>
          </Box>

          <Divider />

          <Typography
            sx={{ fontSize: 13, fontWeight: 800, color: "#17243D" }}
          >
            Ordered Furniture
          </Typography>

          {order.items?.length ? (
            order.items.map((item) => (
              <Box
                key={item.$id}
                sx={{
                  p: 1.8,
                  bgcolor: "#F7F8FA",
                  border: "1px solid #EDF0F4",
                  borderRadius: "12px",
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  gap={2}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 800,
                        color: "#34415A",
                      }}
                    >
                      {item.furnitureName}
                    </Typography>

                    <Typography
                      sx={{ fontSize: 11, color: "#929AAA", mt: 0.5 }}
                    >
                      Quantity: {item.quantity}
                    </Typography>

                    <Typography
                      sx={{ fontSize: 11, color: "#929AAA", mt: 0.5 }}
                    >
                      {formatDate(item.rentalStartDate)} -{" "}
                      {formatDate(item.rentalEndDate)}
                    </Typography>

                    <Typography
                      sx={{ fontSize: 11, color: "#929AAA", mt: 0.5 }}
                    >
                      {item.totalDays} Rental Days
                    </Typography>
                  </Box>

                  <Typography
                    sx={{
                      fontSize: 13,
                      fontWeight: 800,
                      color: "#17243D",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {formatCurrency(Number(item.subtotal || 0))}
                  </Typography>
                </Stack>
              </Box>
            ))
          ) : (
            <Typography sx={{ fontSize: 12, color: "#929AAA" }}>
              No order items found.
            </Typography>
          )}

          <Divider />

          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <FiCreditCard color="#B58B39" />

              <Typography
                sx={{ fontSize: 12, color: "#647087", fontWeight: 700 }}
              >
                Payment Method
              </Typography>
            </Stack>

            <Typography
              sx={{ fontSize: 12, color: "#34415A", fontWeight: 700 }}
            >
              {order.paymentMethod || "N/A"}
            </Typography>
          </Stack>

          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography
              sx={{ fontSize: 12, color: "#647087", fontWeight: 700 }}
            >
              Payment Status
            </Typography>

            <Chip
              label={order.paymentStatus || "Pending"}
              size="small"
              sx={{
                bgcolor: "#FFF3D9",
                color: "#B7791F",
                fontWeight: 800,
                fontSize: 10,
              }}
            />
          </Stack>

          <Box
            sx={{
              p: 2.2,
              bgcolor: "#17243D",
              borderRadius: "12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ color: "#FFFFFF", fontSize: 12, fontWeight: 700 }}
            >
              Total Amount
            </Typography>

            <Typography
              sx={{ color: "#DDBE70", fontSize: 19, fontWeight: 800 }}
            >
              {formatCurrency(Number(order.totalAmount))}
            </Typography>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button
          onClick={onClose}
          variant="contained"
          sx={{
            bgcolor: "#17243D",
            borderRadius: "9px",
            textTransform: "none",
            px: 3,
            "&:hover": { bgcolor: "#263B60" },
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default OrderDetailsDialog;