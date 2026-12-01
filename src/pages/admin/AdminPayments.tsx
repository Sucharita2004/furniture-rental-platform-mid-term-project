
import { useMemo, useState } from "react";

import {
  Box,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import {
  FiCreditCard,
  FiTrendingUp,
  FiClock,
  FiRefreshCcw,
  FiArrowUpRight,
  FiArrowDownRight,
} from "react-icons/fi";

import PaymentsHeader from "../../components/Admin/Payments/PaymentsHeader";

import PaymentsTable, {
  type Payment,
} from "../../components/Admin/Payments/PaymentsTable";

import PaymentDetails from "../../components/Admin/Payments/PaymentDetails";

const payments: Payment[] = [
  {
    id: "01",
    transactionId: "TXN-2026-001",
    customer: "Rahul Sharma",
    email: "rahul@example.com",
    amount: 12500,
    method: "UPI",
    date: "28 Nov, 2026",
    status: "Completed",
  },
  {
    id: "02",
    transactionId: "TXN-2026-002",
    customer: "Priya Das",
    email: "priya@example.com",
    amount: 8500,
    method: "Credit Card",
    date: "27 Nov, 2026",
    status: "Pending",
  },
  {
    id: "03",
    transactionId: "TXN-2026-003",
    customer: "Amit Roy",
    email: "amit@example.com",
    amount: 18000,
    method: "Net Banking",
    date: "26 Nov, 2026",
    status: "Completed",
  },
  {
    id: "04",
    transactionId: "TXN-2026-004",
    customer: "Sneha Paul",
    email: "sneha@example.com",
    amount: 6500,
    method: "UPI",
    date: "25 Nov, 2026",
    status: "Failed",
  },
  {
    id: "05",
    transactionId: "TXN-2026-005",
    customer: "Arjun Sen",
    email: "arjun@example.com",
    amount: 9200,
    method: "Debit Card",
    date: "24 Nov, 2026",
    status: "Refunded",
  },
  {
    id: "06",
    transactionId: "TXN-2026-006",
    customer: "Riya Ghosh",
    email: "riya@example.com",
    amount: 14500,
    method: "UPI",
    date: "23 Nov, 2026",
    status: "Processing",
  },
];

const AdminPayments = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);

  const filteredPayments = useMemo(() => {
    const search = searchTerm.toLowerCase();

    return payments.filter(
      (payment) =>
        payment.transactionId.toLowerCase().includes(search) ||
        payment.customer.toLowerCase().includes(search) ||
        payment.email.toLowerCase().includes(search) ||
        payment.method.toLowerCase().includes(search) ||
        payment.status.toLowerCase().includes(search)
    );
  }, [searchTerm]);

  const completedPayments = payments.filter(
    (payment) => payment.status === "Completed"
  );

  const pendingPayments = payments.filter(
    (payment) => payment.status === "Pending"
  );

  const refundedPayments = payments.filter(
    (payment) => payment.status === "Refunded"
  );

  const totalRevenue = completedPayments.reduce(
    (total, payment) => total + payment.amount,
    0
  );

  const summaryCards = [
    {
      label: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      detail: "From completed transactions",
      icon: <FiTrendingUp />,
      color: "#43845A",
      background: "#EAF4ED",
      trend: "Completed",
    },
    {
      label: "Total Transactions",
      value: payments.length.toString().padStart(2, "0"),
      detail: "All recorded payments",
      icon: <FiCreditCard />,
      color: "#55769D",
      background: "#EAF0F8",
      trend: "Records",
    },
    {
      label: "Pending Payments",
      value: pendingPayments.length.toString().padStart(2, "0"),
      detail: "Awaiting confirmation",
      icon: <FiClock />,
      color: "#B78332",
      background: "#FFF5E5",
      trend: "Pending",
    },
    {
      label: "Refunded Payments",
      value: refundedPayments.length.toString().padStart(2, "0"),
      detail: "Refunded transactions",
      icon: <FiRefreshCcw />,
      color: "#7962AE",
      background: "#F0EDFA",
      trend: "Refunded",
    },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        color: "#17243D",
        fontFamily: "'Manrope', sans-serif",
      }}
    >
      <PaymentsHeader
        searchTerm={searchTerm}
        onSearch={setSearchTerm}
      />

      {/* Payment Summary */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            xl: "repeat(4, 1fr)",
          },
          gap: 2,
          mb: 4,
        }}
      >
        {summaryCards.map((item) => (
          <Paper
            key={item.label}
            elevation={0}
            sx={{
              p: 2.5,
              border: "1px solid #E9ECF2",
              borderRadius: 3,
              backgroundColor: "#FFFFFF",
            }}
          >
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Typography sx={{ fontSize: 12, fontWeight: 700, color: "#858B98" }}>
                {item.label}
              </Typography>

              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  backgroundColor: item.background,
                  color: item.color,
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
                mt: 2,
                fontSize: { xs: 25, md: 27 },
                fontWeight: 800,
                color: "#17243D",
                letterSpacing: -0.8,
              }}
            >
              {item.value}
            </Typography>

            <Stack direction="row" alignItems="center" spacing={0.7} sx={{ mt: 1 }}>
              <Box sx={{ color: item.color, display: "flex" }}>
                <FiArrowUpRight size={13} />
              </Box>

              <Typography sx={{ fontSize: 10, color: "#9298A4" }}>
                {item.detail}
              </Typography>
            </Stack>
          </Paper>
        ))}
      </Box>

      {/* Finance Banner */}
      <Paper
        elevation={0}
        sx={{
          mb: 3,
          p: { xs: 2.5, md: 3.5 },
          borderRadius: 3,
          backgroundColor: "#17243D",
          color: "#FFFFFF",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: 210,
            height: 210,
            borderRadius: "50%",
            border: "1px solid rgba(221,190,112,0.18)",
            right: -40,
            top: -110,
          }}
        />

        <Box sx={{ position: "relative", zIndex: 1 }}>
          <Typography
            sx={{
              color: "#DDBE70",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: 2,
              mb: 1,
            }}
          >
            FINANCIAL OVERVIEW
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 20, md: 25 },
              fontWeight: 800,
            }}
          >
            Every transaction, accounted for.
          </Typography>

          <Typography
            sx={{
              color: "#B9C1CF",
              fontSize: 12,
              mt: 1,
              maxWidth: 520,
              lineHeight: 1.8,
            }}
          >
            Keep track of your rental revenue, payment confirmations and
            refund records from one organized financial workspace.
          </Typography>

          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{ mt: 2.5 }}
          >
            <FiArrowDownRight size={17} color="#DDBE70" />

            <Typography sx={{ color: "#DDBE70", fontSize: 11, fontWeight: 700 }}>
              {completedPayments.length} completed transactions
            </Typography>
          </Stack>
        </Box>
      </Paper>

      {/* Transaction Table */}
      <PaymentsTable
        payments={filteredPayments}
        onView={setSelectedPayment}
      />

      {/* Footer */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ sm: "center" }}
        spacing={1}
        sx={{ mt: 3 }}
      >
        <Typography sx={{ fontSize: 11, color: "#9AA2AE" }}>
          Showing {filteredPayments.length} of {payments.length} transactions
        </Typography>

        <Stack direction="row" alignItems="center" spacing={0.7}>
          <FiArrowUpRight color="#B99A50" size={14} />

          <Typography sx={{ fontSize: 11, color: "#9A824B", fontWeight: 700 }}>
            FurniRent Financial Management
          </Typography>
        </Stack>
      </Stack>

      {/* Payment Details */}
      <PaymentDetails
        open={Boolean(selectedPayment)}
        payment={selectedPayment}
        onClose={() => setSelectedPayment(null)}
      />
    </Box>
  );
};

export default AdminPayments;
