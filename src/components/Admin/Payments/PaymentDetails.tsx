
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

import {
  FiCheckCircle,
  FiCreditCard,
  FiHash,
  FiUser,
  FiX,
} from "react-icons/fi";

import type { Payment } from "./PaymentsTable";
import PaymentStatus from "./PaymentStatus";

interface PaymentDetailsProps {
  open: boolean;
  payment: Payment | null;
  onClose: () => void;
}

const PaymentDetails = ({
  open,
  payment,
  onClose,
}: PaymentDetailsProps) => {
  if (!payment) return null;

  const detailItems = [
    {
      label: "Transaction ID",
      value: payment.transactionId,
      icon: <FiHash />,
    },
    {
      label: "Customer",
      value: payment.customer,
      icon: <FiUser />,
    },
    {
      label: "Email Address",
      value: payment.email,
      icon: <FiUser />,
    },
    {
      label: "Payment Method",
      value: payment.method,
      icon: <FiCreditCard />,
    },
    {
      label: "Payment Date",
      value: payment.date,
      icon: <FiCheckCircle />,
    },
  ];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: "hidden",
        },
      }}
    >
      <Box
        sx={{
          px: 3,
          py: 2.5,
          backgroundColor: "#17243D",
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography sx={{ fontSize: 18, fontWeight: 800 }}>
            Payment Details
          </Typography>

          <Typography sx={{ fontSize: 11, color: "#B9C1CF", mt: 0.5 }}>
            Transaction information and payment summary
          </Typography>
        </Box>

        <IconButton
          onClick={onClose}
          aria-label="Close payment details"
          sx={{
            color: "#FFFFFF",
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.12)",
            },
          }}
        >
          <FiX />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: 3 }}>
        <Box
          sx={{
            p: 2.5,
            borderRadius: 2.5,
            backgroundColor: "#F8F6F0",
            border: "1px solid #EEE7D7",
            mb: 3,
          }}
        >
          <Typography sx={{ fontSize: 11, color: "#98752D", fontWeight: 800 }}>
            TOTAL PAYMENT
          </Typography>

          <Typography
            sx={{
              fontSize: 32,
              fontWeight: 800,
              color: "#17243D",
              mt: 1,
            }}
          >
            ₹{payment.amount.toLocaleString("en-IN")}
          </Typography>

          <Box sx={{ mt: 1.5 }}>
            <PaymentStatus status={payment.status} />
          </Box>
        </Box>

        <Typography
          sx={{
            fontSize: 13,
            fontWeight: 800,
            color: "#17243D",
            mb: 2,
          }}
        >
          Transaction Information
        </Typography>

        <Stack spacing={2}>
          {detailItems.map((item) => (
            <Box
              key={item.label}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                <Box sx={{ color: "#B99A50", display: "flex" }}>
                  {item.icon}
                </Box>

                <Typography sx={{ fontSize: 12, color: "#858B98" }}>
                  {item.label}
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#17243D",
                  textAlign: "right",
                  overflowWrap: "anywhere",
                }}
              >
                {item.value}
              </Typography>
            </Box>
          ))}
        </Stack>

        <Divider sx={{ my: 2.5, borderColor: "#EEF0F3" }} />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography sx={{ fontSize: 13, color: "#687386" }}>
            Transaction Amount
          </Typography>

          <Typography sx={{ fontSize: 16, fontWeight: 800, color: "#17243D" }}>
            ₹{payment.amount.toLocaleString("en-IN")}
          </Typography>
        </Box>

        <Button
          fullWidth
          onClick={onClose}
          variant="contained"
          sx={{
            mt: 3,
            py: 1.2,
            borderRadius: 2,
            backgroundColor: "#17243D",
            textTransform: "none",
            fontWeight: 700,
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#253858",
              boxShadow: "none",
            },
          }}
        >
          Close Details
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentDetails;
