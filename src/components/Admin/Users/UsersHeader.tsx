
import {
  Box,
  TextField,
  Typography,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";

import { FiUsers, FiSearch } from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  setSearchTerm,
  setRoleFilter,
} from "../../../store/slice/admin/adminUser.slice";

const UsersHeader = () => {
  const dispatch = useAppDispatch();

  const searchTerm = useAppSelector((state) => state.adminUsers.searchTerm);
  const roleFilter = useAppSelector((state) => state.adminUsers.roleFilter);

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        mb: { xs: 2, sm: 2.5, md: 3 },
        display: "flex",
        flexDirection: { xs: "column", lg: "row" },
        justifyContent: "space-between",
        alignItems: { xs: "stretch", lg: "center" },
        gap: { xs: 2, md: 2.5 },
      }}
    >
      {/* Page Title */}
      <Box sx={{ minWidth: 0 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, sm: 1.2 },
          }}
        >
          <Box
            sx={{
              width: { xs: 38, sm: 43 },
              height: { xs: 38, sm: 43 },
              flexShrink: 0,
              borderRadius: { xs: "11px", sm: "13px" },
              bgcolor: "#17243D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#DDBE70",
            }}
          >
            <FiUsers size={21} />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: { xs: 19, sm: 22, md: 25 },
                fontWeight: 800,
                color: "#17243D",
                letterSpacing: "-0.5px",
                lineHeight: 1.3,
              }}
            >
              User Management
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: 10.5, sm: 12 },
                color: "#8490A3",
                mt: 0.3,
                lineHeight: 1.5,
              }}
            >
              Manage and monitor your customers and vendors
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Search and Role Filter */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: "stretch",
          gap: 1.2,
          width: { xs: "100%", lg: "auto" },
          minWidth: 0,
        }}
      >
        {/* Search */}
        <TextField
          fullWidth
          size="small"
          value={searchTerm}
          onChange={(event) => dispatch(setSearchTerm(event.target.value))}
          placeholder="Search name, email or phone..."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <FiSearch color="#8490A3" size={18} />
              </InputAdornment>
            ),
          }}
          sx={{
            flex: 1,
            minWidth: 0,
            width: { xs: "100%", sm: 250, md: 280, lg: 300 },
            "& .MuiOutlinedInput-root": {
              height: { xs: 42, sm: 45 },
              borderRadius: "12px",
              bgcolor: "#FFFFFF",
              fontSize: { xs: 11, sm: 12 },
              "& fieldset": {
                borderColor: "#E5EAF2",
              },
              "&:hover fieldset": {
                borderColor: "#DDBE70",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#DDBE70",
              },
            },
          }}
        />

        {/* Role Filter */}
        <FormControl
          size="small"
          sx={{
            width: { xs: "100%", sm: 140 },
            minWidth: { xs: 0, sm: 140 },
            flexShrink: 0,
          }}
        >
          <Select
            value={roleFilter}
            onChange={(event) => dispatch(setRoleFilter(event.target.value))}
            displayEmpty
            sx={{
              height: { xs: 42, sm: 45 },
              borderRadius: "12px",
              bgcolor: "#FFFFFF",
              color: "#17243D",
              fontSize: 12,
              fontWeight: 600,

              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#E5EAF2",
              },

              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#DDBE70",
              },

              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#DDBE70",
              },
            }}
          >
            <MenuItem value="all">All Users</MenuItem>
            <MenuItem value="user">User</MenuItem>
            <MenuItem value="vendor">Vendor</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Box>
  );
};

export default UsersHeader;
