
import {
  Avatar,
  Box,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import {
  FiArrowDownLeft,
  FiEye,
  FiMoreHorizontal,
} from "react-icons/fi";

import PaymentStatus, { type PaymentStatusType } from "./PaymentStatus";

export interface Payment {
  id: string;
  transactionId: string;
  customer: string;
  email: string;
  amount: number;
  method: string;
  date: string;
  status: PaymentStatusType;
}

interface PaymentsTableProps {
  payments: Payment[];
  onView: (payment: Payment) => void;
}

const PaymentsTable = ({
  payments,
  onView,
}: PaymentsTableProps) => {
  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((part) => part.charAt(0))
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid #E9ECF2",
        borderRadius: 3,
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
      }}
    >
      <Box
        sx={{
          px: 3,
          py: 2.5,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
          borderBottom: "1px solid #EEF0F3",
        }}
      >
        <Box>
          <Typography
            sx={{ fontSize: 17, fontWeight: 800, color: "#17243D" }}
          >
            Transaction History
          </Typography>

          <Typography sx={{ fontSize: 12, color: "#9298A4", mt: 0.5 }}>
            Recent payment activity across your platform
          </Typography>
        </Box>

        <Typography
          sx={{
            fontSize: 11,
            fontWeight: 800,
            color: "#98752D",
            backgroundColor: "#F8F5EC",
            px: 1.5,
            py: 0.8,
            borderRadius: 1.5,
            whiteSpace: "nowrap",
          }}
        >
          {payments.length} RECORDS
        </Typography>
      </Box>

      <TableContainer>
        <Table sx={{ minWidth: 900 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#F8F9FB" }}>
              {[
                "TRANSACTION",
                "CUSTOMER",
                "AMOUNT",
                "PAYMENT METHOD",
                "DATE",
                "STATUS",
                "ACTION",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{
                    py: 2,
                    color: "#9298A4",
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: 0.8,
                    whiteSpace: "nowrap",
                    borderBottom: "1px solid #EEF0F3",
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {payments.length > 0 ? (
              payments.map((payment, index) => (
                <TableRow
                  key={payment.id}
                  hover
                  sx={{
                    "& td": {
                      borderBottom: "1px solid #F0F1F4",
                      py: 2,
                    },
                    "&:last-child td": {
                      borderBottom: 0,
                    },
                    "&:hover": {
                      backgroundColor: "#FCFBF8",
                    },
                  }}
                >
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                      <Box
                        sx={{
                          width: 35,
                          height: 35,
                          borderRadius: 1.5,
                          display: "grid",
                          placeItems: "center",
                          color: "#B28A36",
                          backgroundColor: "#F8F4EA",
                        }}
                      >
                        <FiArrowDownLeft size={17} />
                      </Box>

                      <Box>
                        <Typography
                          sx={{
                            fontSize: 12,
                            fontWeight: 800,
                            color: "#17243D",
                          }}
                        >
                          {payment.transactionId}
                        </Typography>

                        <Typography sx={{ fontSize: 10, color: "#A0A6B0", mt: 0.3 }}>
                          Rental payment
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>

                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                      <Avatar
                        sx={{
                          width: 34,
                          height: 34,
                          backgroundColor: index % 2 === 0 ? "#E9EFF8" : "#F5EFE3",
                          color: "#17243D",
                          fontSize: 11,
                          fontWeight: 800,
                        }}
                      >
                        {getInitials(payment.customer)}
                      </Avatar>

                      <Box>
                        <Typography
                          sx={{
                            fontSize: 12,
                            fontWeight: 700,
                            color: "#17243D",
                          }}
                        >
                          {payment.customer}
                        </Typography>

                        <Typography sx={{ fontSize: 10, color: "#9AA2AE", mt: 0.3 }}>
                          {payment.email}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 800,
                        color: "#17243D",
                        whiteSpace: "nowrap",
                      }}
                    >
                      ₹{payment.amount.toLocaleString("en-IN")}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography sx={{ fontSize: 12, color: "#687386", fontWeight: 600 }}>
                      {payment.method}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontSize: 11,
                        color: "#858B98",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {payment.date}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <PaymentStatus status={payment.status} />
                  </TableCell>

                  <TableCell>
                    <Box sx={{ display: "flex", gap: 0.5 }}>
                      <IconButton
                        size="small"
                        aria-label="View payment details"
                        onClick={() => onView(payment)}
                        sx={{
                          color: "#65748B",
                          "&:hover": {
                            backgroundColor: "#F0F2F6",
                            color: "#17243D",
                          },
                        }}
                      >
                        <FiEye size={16} />
                      </IconButton>

                      <IconButton
                        size="small"
                        aria-label="More payment options"
                        sx={{ color: "#9298A4" }}
                      >
                        <FiMoreHorizontal size={18} />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 7 }}>
                  <Typography
                    sx={{ fontSize: 14, fontWeight: 700, color: "#17243D" }}
                  >
                    No transactions found
                  </Typography>

                  <Typography sx={{ fontSize: 12, color: "#9298A4", mt: 0.5 }}>
                    Try searching with another transaction or customer name.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default PaymentsTable;
