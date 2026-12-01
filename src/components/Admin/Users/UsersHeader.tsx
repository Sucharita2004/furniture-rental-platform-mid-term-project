
import { Box, TextField, Typography, InputAdornment } from "@mui/material";

import { FiUsers, FiSearch } from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import { setSearchTerm } from "../../../store/slice/admin/adminUser.slice";

const UsersHeader = () => {
  const dispatch = useAppDispatch();

  const searchTerm = useAppSelector(
    (state) => state.adminUsers.searchTerm,
  );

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
          width: { xs: "100%", md: 340 },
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
    </Box>
  );
};

export default UsersHeader;
