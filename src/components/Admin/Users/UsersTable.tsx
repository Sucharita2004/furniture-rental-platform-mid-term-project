
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Select,
  MenuItem,
  CircularProgress,
  Button,
} from "@mui/material";

import {
  FiUsers,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import UsersTableRow from "./UsersTableRow";

import {
  setLimit,
  setPage,
} from "../../../store/slice/admin/adminUser.slice";

const headings = [
  "User",
  "User Contact",
  "Join Date",
  "Role",
  "Status",
  "Actions",
];

const UsersTable = () => {
  const dispatch = useAppDispatch();

  const {
    adminUsers,
    isLoading,
    pagination,
    searchTerm,
    roleFilter,
  } = useAppSelector((state) => state.adminUsers);

  const { page, limit, totalItems, totalPages } = pagination;

  const filteredUsers = (adminUsers ?? []).filter((user) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      user.name?.toLowerCase().includes(search) ||
      user.email?.toLowerCase().includes(search) ||
      String(user.phone ?? "").toLowerCase().includes(search);

    const matchesRole =
      roleFilter === "all" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const startIndex = totalItems === 0 ? 0 : (page - 1) * limit + 1;
  const endIndex = Math.min(page * limit, totalItems);

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        minWidth: 0,
        overflow: "hidden",
        borderRadius: { xs: "12px", sm: "16px", md: "20px" },
        border: "1px solid #E2E8F0",
        backgroundColor: "#FFFFFF",
        boxShadow: "0 8px 30px rgba(23, 36, 61, 0.05)",
      }}
    >
      {/* TABLE TITLE */}
      <Box
        sx={{
          px: { xs: 1.5, sm: 2, md: 3 },
          py: { xs: 1.7, sm: 2, md: 2.5 },
          display: "flex",
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
          gap: 1.5,
          flexWrap: "wrap",
          background: "linear-gradient(120deg, #17243D 0%, #243957 100%)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, sm: 1.5 },
            minWidth: 0,
          }}
        >
          <Box
            sx={{
              width: { xs: 35, sm: 42 },
              height: { xs: 35, sm: 42 },
              flexShrink: 0,
              borderRadius: { xs: "10px", sm: "12px" },
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#17243D",
              backgroundColor: "#DDBE70",
            }}
          >
            <FiUsers size={20} />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                color: "#FFFFFF",
                fontFamily: "'Poppins', sans-serif",
                fontSize: { xs: 14, sm: 17, md: 19 },
                fontWeight: 700,
                letterSpacing: "0.3px",
              }}
            >
              User Management
            </Typography>

            <Typography
              sx={{
                color: "#C5D0DF",
                fontFamily: "'Inter', sans-serif",
                fontSize: { xs: 10, sm: 12 },
                mt: 0.3,
              }}
            >
              Manage and monitor registered users
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            px: { xs: 1.2, sm: 2 },
            py: 0.8,
            borderRadius: "30px",
            backgroundColor: "rgba(221, 190, 112, 0.13)",
            border: "1px solid rgba(221, 190, 112, 0.35)",
            alignSelf: { xs: "flex-start", sm: "center" },
            flexShrink: 0,
          }}
        >
          <Typography
            sx={{
              color: "#E5C46B",
              fontFamily: "'Poppins', sans-serif",
              fontSize: { xs: 10, sm: 12 },
              fontWeight: 700,
              whiteSpace: "nowrap",
            }}
          >
            Total Users: {totalItems}
          </Typography>
        </Box>
      </Box>

      {/* TABLE */}
      <TableContainer
        sx={{
          width: "100%",
          overflowX: "auto",
          WebkitOverflowScrolling: "touch",
          "&::-webkit-scrollbar": {
            height: "6px",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#A0AAB8",
            borderRadius: "10px",
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "#F1F5F9",
          },
        }}
      >
        <Table
          sx={{
            minWidth: { xs: 950, md: 1000 },
            tableLayout: "fixed",
            borderCollapse: "collapse",
          }}
        >
          <colgroup>
            <col style={{ width: "18%" }} />
            <col style={{ width: "24%" }} />
            <col style={{ width: "16%" }} />
            <col style={{ width: "14%" }} />
            <col style={{ width: "16%" }} />
            <col style={{ width: "12%" }} />
          </colgroup>

          {/* TABLE HEADER */}
          <TableHead>
            <TableRow sx={{ backgroundColor: "#F1F5F9" }}>
              {headings.map((heading, index) => (
                <TableCell
                  key={heading}
                  sx={{
                    py: { xs: 1.7, sm: 2.5 },
                    px: { xs: 1.5, sm: 2 },
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: { xs: "10px", sm: "11px" },
                    fontWeight: 800,
                    letterSpacing: { xs: "1px", sm: "1.5px" },
                    textTransform: "uppercase",
                    color: index === 1 ? "#A47B28" : "#17243D",
                    backgroundColor:
                      index === 1 ? "#FFF7E5" : "#F1F5F9",
                    borderBottom: "2px solid #DDBE70",
                    whiteSpace: "nowrap",
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          {/* TABLE BODY */}
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <Box sx={{ py: 6 }}>
                    <CircularProgress sx={{ color: "#DDBE70" }} />
                    <Typography sx={{ mt: 1, color: "#64748B" }}>
                      Loading users...
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <UsersTableRow key={user.$id} user={user} />
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <Box sx={{ py: 6 }}>
                    <FiUsers size={28} color="#94A3B8" />

                    <Typography
                      sx={{
                        mt: 1,
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 700,
                        color: "#17243D",
                      }}
                    >
                      No Users Found
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* PAGINATION FOOTER */}
      <Box
        sx={{
          px: { xs: 1.5, sm: 2, md: 3 },
          py: { xs: 1.7, sm: 2 },
          display: "flex",
          alignItems: { xs: "stretch", md: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
          gap: { xs: 1.8, md: 2 },
          backgroundColor: "#FAFBFD",
          borderTop: "1px solid #E8EDF3",
        }}
      >
        {/* ROWS PER PAGE */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1.2,
          }}
        >
          <Typography
            sx={{
              color: "#64748B",
              fontFamily: "'Inter', sans-serif",
              fontSize: { xs: 11, sm: 12 },
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            Rows per page
          </Typography>

          <Select
            size="small"
            value={limit}
            onChange={(event) =>
              dispatch(setLimit(Number(event.target.value)))
            }
            sx={{
              minWidth: 72,
              height: 35,
              borderRadius: "9px",
              backgroundColor: "#FFFFFF",
              fontFamily: "'Poppins', sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              color: "#17243D",
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#DCE3EC",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#DDBE70",
              },
            }}
          >
            {[5, 10, 15, 20, 25].map((value) => (
              <MenuItem key={value} value={value}>
                {value}
              </MenuItem>
            ))}
          </Select>
        </Box>

        {/* PAGE INFORMATION */}
        <Typography
          sx={{
            color: "#64748B",
            fontFamily: "'Inter', sans-serif",
            fontSize: { xs: 11, sm: 12 },
            fontWeight: 500,
            whiteSpace: "nowrap",
            textAlign: { xs: "center", md: "left" },
          }}
        >
          <Box component="span" sx={{ color: "#17243D", fontWeight: 800 }}>
            {startIndex}–{endIndex}
          </Box>{" "}
          of{" "}
          <Box component="span" sx={{ color: "#17243D", fontWeight: 800 }}>
            {totalItems}
          </Box>{" "}
          users
        </Typography>

        {/* PREVIOUS / NEXT BUTTONS */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: { xs: "space-between", md: "flex-end" },
            gap: { xs: 0.8, sm: 1.2 },
          }}
        >
          <Button
            disabled={isLoading || page <= 1}
            onClick={() => dispatch(setPage(page - 1))}
            startIcon={<FiChevronLeft size={17} />}
            sx={{
              px: { xs: 1.2, sm: 2 },
              py: 0.9,
              minWidth: { xs: 0, sm: 105 },
              flex: { xs: 1, sm: "initial" },
              borderRadius: "10px",
              textTransform: "none",
              fontFamily: "'Poppins', sans-serif",
              fontSize: { xs: 10, sm: 12 },
              fontWeight: 700,
              color: "#17243D",
              backgroundColor: "#FFFFFF",
              border: "1px solid #DDBE70",
              boxShadow: "0 3px 8px rgba(23, 36, 61, 0.05)",
              transition: "all 0.25s ease",
              "&:hover": {
                backgroundColor: "#17243D",
                color: "#E5C46B",
                borderColor: "#17243D",
                transform: "translateY(-2px)",
                boxShadow: "0 5px 12px rgba(23, 36, 61, 0.15)",
              },
              "&.Mui-disabled": {
                color: "#A0AAB8",
                backgroundColor: "#F1F5F9",
                borderColor: "#E2E8F0",
              },
            }}
          >
            Previous
          </Button>

          <Box
            sx={{
              minWidth: 38,
              height: 36,
              px: 1,
              borderRadius: "9px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#17243D",
              backgroundColor: "#FFF5D9",
              border: "1px solid #E5C46B",
              fontFamily: "'Poppins', sans-serif",
              fontSize: "12px",
              fontWeight: 800,
              flexShrink: 0,
            }}
          >
            {page}
          </Box>

          <Button
            disabled={isLoading || page >= totalPages}
            onClick={() => dispatch(setPage(page + 1))}
            endIcon={<FiChevronRight size={17} />}
            sx={{
              px: { xs: 1.2, sm: 2 },
              py: 0.9,
              minWidth: { xs: 0, sm: 105 },
              flex: { xs: 1, sm: "initial" },
              borderRadius: "10px",
              textTransform: "none",
              fontFamily: "'Poppins', sans-serif",
              fontSize: { xs: 10, sm: 12 },
              fontWeight: 700,
              color: "#17243D",
              background: "linear-gradient(135deg, #E5C46B, #DDBE70)",
              border: "1px solid #DDBE70",
              boxShadow: "0 4px 12px rgba(221, 190, 112, 0.2)",
              transition: "all 0.25s ease",
              "&:hover": {
                background: "#17243D",
                color: "#E5C46B",
                borderColor: "#17243D",
                transform: "translateY(-2px)",
                boxShadow: "0 5px 12px rgba(23, 36, 61, 0.15)",
              },
              "&.Mui-disabled": {
                color: "#A0AAB8",
                background: "#F1F5F9",
                borderColor: "#E2E8F0",
              },
            }}
          >
            Next
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default UsersTable;
