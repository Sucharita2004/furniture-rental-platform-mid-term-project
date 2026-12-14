import { Box, InputAdornment, MenuItem, TextField } from "@mui/material";

import { FiSearch } from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import { setPage, setSearchTerm } from "../../../store/slice/admin/adminUser.slice";
import { setActiveStatus } from "../../../store/slice/user/order.slice";

const OrdersFilter = () => {
  const dispatch = useAppDispatch();

  const { searchTerm, activeStatus } = useAppSelector((state) => state.order);

  const handleSearchChange = (value: string) => {
    dispatch(setSearchTerm(value));
    dispatch(setPage(0));
  };

  const handleStatusChange = (value: string) => {
    dispatch(setActiveStatus(value));
    dispatch(setPage(0));
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: {
          xs: "column",
          sm: "row",
        },
        gap: 2,
        width: "100%",
      }}
    >
      <TextField
        fullWidth
        size="small"
        value={searchTerm}
        onChange={(event) => handleSearchChange(event.target.value)}
        placeholder="Search order, customer, furniture..."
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
            minHeight: 44,
            borderRadius: "10px",
            bgcolor: "#FAFBFD",
            fontSize: 12,
          },
        }}
      />

      <TextField
        select
        size="small"
        value={activeStatus}
        onChange={(event) => handleStatusChange(event.target.value)}
        sx={{
          minWidth: {
            xs: "100%",
            sm: 190,
          },
          "& .MuiOutlinedInput-root": {
            minHeight: 44,
            borderRadius: "10px",
            bgcolor: "#FAFBFD",
            fontSize: 12,
          },
        }}
      >
        <MenuItem value="All Orders">All Orders</MenuItem>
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
