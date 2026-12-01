import { Box, InputAdornment, MenuItem, TextField } from "@mui/material";
import { FiSearch } from "react-icons/fi";

interface OrdersFilterProps {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

const OrdersFilter = ({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: OrdersFilterProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        gap: 2,
        mb: 3,
        width: "100%",
      }}
    >
      <TextField
        fullWidth
        size="small"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by order ID or customer..."
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <FiSearch color="#7B8495" />
              </InputAdornment>
            ),
          },
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            minHeight: 46,
            borderRadius: 2,
            bgcolor: "#FFFFFF",
          },
        }}
      />

      <TextField
        select
        size="small"
        value={status}
        onChange={(event) => onStatusChange(event.target.value)}
        sx={{
          minWidth: { xs: "100%", sm: 190 },
          "& .MuiOutlinedInput-root": {
            minHeight: 46,
            borderRadius: 2,
            bgcolor: "#FFFFFF",
          },
        }}
      >
        <MenuItem value="All">All Orders</MenuItem>
        <MenuItem value="Pending">Pending</MenuItem>
        <MenuItem value="Confirmed">Confirmed</MenuItem>
        <MenuItem value="Active">Active</MenuItem>
        <MenuItem value="Completed">Completed</MenuItem>
        <MenuItem value="Cancelled">Cancelled</MenuItem>
      </TextField>
    </Box>
  );
};

export default OrdersFilter;