
import {
  Box,
  Button,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";

import {
  FiCreditCard,
  FiDownload,
  FiSearch,
} from "react-icons/fi";

interface PaymentsHeaderProps {
  searchTerm: string;
  onSearch: (value: string) => void;
}

const PaymentsHeader = ({
  searchTerm,
  onSearch,
}: PaymentsHeaderProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", md: "center" },
        flexDirection: { xs: "column", md: "row" },
        gap: 2.5,
        mb: 4,
      }}
    >
      <Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
          <FiCreditCard size={16} color="#B99A50" />

          <Typography
            sx={{
              fontSize: 11,
              fontWeight: 800,
              color: "#B99A50",
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Finance Management / Payments
          </Typography>
        </Box>

        <Typography
          sx={{
            fontSize: { xs: 25, md: 32 },
            fontWeight: 800,
            color: "#17243D",
            letterSpacing: -0.8,
          }}
        >
          Payments & Transactions
        </Typography>

        <Typography sx={{ fontSize: 13, color: "#858B98", mt: 0.8 }}>
          Monitor rental payments, transaction records and payment statuses.
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: 1.5,
          width: { xs: "100%", md: "auto" },
          flexDirection: { xs: "column", sm: "row" },
        }}
      >
        <TextField
          size="small"
          placeholder="Search transaction..."
          value={searchTerm}
          onChange={(event) => onSearch(event.target.value)}
          sx={{
            width: { xs: "100%", sm: 235 },
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              backgroundColor: "#FFFFFF",
              "& fieldset": { borderColor: "#E5E8ED" },
              "&:hover fieldset": { borderColor: "#DDBE70" },
              "&.Mui-focused fieldset": { borderColor: "#B99A50" },
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <FiSearch size={17} color="#9298A4" />
              </InputAdornment>
            ),
          }}
        />

        <Button
          variant="outlined"
          startIcon={<FiDownload size={16} />}
          sx={{
            px: 2.2,
            borderRadius: 2,
            borderColor: "#DDE1E7",
            color: "#17243D",
            fontSize: 12,
            fontWeight: 700,
            textTransform: "none",
            whiteSpace: "nowrap",
            "&:hover": {
              borderColor: "#B99A50",
              backgroundColor: "#FBF9F4",
            },
          }}
        >
          Export Report
        </Button>
      </Box>
    </Box>
  );
};

export default PaymentsHeader;
