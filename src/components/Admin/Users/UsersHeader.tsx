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
        mb: 3,
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "space-between",
        alignItems: { xs: "stretch", md: "center" },
        gap: 2,
      }}
    >
      <Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
          <Box
            sx={{
              width: 43,
              height: 43,
              borderRadius: "13px",
              bgcolor: "#17243D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#DDBE70",
            }}
          >
            <FiUsers size={22} />
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: { xs: 21, md: 25 },
                fontWeight: 800,
                color: "#17243D",
                letterSpacing: "-0.5px",
              }}
            >
              User Management
            </Typography>

            <Typography sx={{ fontSize: 12, color: "#8490A3", mt: 0.3 }}>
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
          alignItems: "center",
          gap: 1.2,
          width: { xs: "100%", md: "auto" },
        }}
      >
        {/* Search */}
        <TextField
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
            width: { xs: "100%", sm: 280, md: 340 },
            "& .MuiOutlinedInput-root": {
              height: 45,
              borderRadius: "12px",
              bgcolor: "#FFFFFF",
              fontSize: 12,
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
            width: { xs: "100%", sm: 145 },
            minWidth: 145,
          }}
        >
          <Select
            value={roleFilter}
            onChange={(event) => dispatch(setRoleFilter(event.target.value))}
            displayEmpty
            sx={{
              height: 45,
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
