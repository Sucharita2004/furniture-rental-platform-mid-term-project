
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

  // Search and Role Filtering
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
        overflow: "hidden",
        borderRadius: "20px",
        border: "1px solid #E2E8F0",
        backgroundColor: "#FFFFFF",
        boxShadow: "0 8px 30px rgba(23, 36, 61, 0.05)",
      }}
    >
      {/* TABLE TITLE */}
      <Box
        sx={{
          px: { xs: 2, md: 3 },
          py: 2.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          flexWrap: "wrap",
          background: "linear-gradient(120deg, #17243D 0%, #243957 100%)",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#17243D",
              backgroundColor: "#DDBE70",
            }}
          >
            <FiUsers size={21} />
          </Box>

          <Box>
            <Typography
              sx={{
                color: "#FFFFFF",
                fontFamily: "'Poppins', sans-serif",
                fontSize: { xs: "16px", sm: "19px" },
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
                fontSize: "12px",
                mt: 0.3,
              }}
            >
              Manage and monitor registered users
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            px: 2,
            py: 0.8,
            borderRadius: "30px",
            backgroundColor: "rgba(221, 190, 112, 0.13)",
            border: "1px solid rgba(221, 190, 112, 0.35)",
          }}
        >
          <Typography
            sx={{
              color: "#E5C46B",
              fontFamily: "'Poppins', sans-serif",
              fontSize: "12px",
              fontWeight: 700,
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
          "&::-webkit-scrollbar": {
            height: "7px",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#A0AAB8",
            borderRadius: "10px",
          },
        }}
      >
        <Table
          sx={{
            width: "100%",
            minWidth: 1000,
            tableLayout: "fixed",
            borderCollapse: "collapse",
          }}
        >
          {/* Fixed column widths */}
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
            <TableRow
              sx={{
                backgroundColor: "#F1F5F9",
              }}
            >
              {headings.map((heading, index) => (
                <TableCell
                  key={heading}
                  sx={{
                    py: 2.5,
                    px: 2,
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: "11px",
                    fontWeight: 800,
                    letterSpacing: "1.5px",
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
                <UsersTableRow
                  key={user.$id}
                  user={user}
                />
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
          px: { xs: 2, md: 3 },
          py: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          flexWrap: "wrap",
          backgroundColor: "#FAFBFD",
          borderTop: "1px solid #E8EDF3",
        }}
      >
        {/* ROWS PER PAGE */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.2,
          }}
        >
          <Typography
            sx={{
              color: "#64748B",
              fontFamily: "'Inter', sans-serif",
              fontSize: "12px",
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
            fontSize: "12px",
            fontWeight: 500,
            whiteSpace: "nowrap",
          }}
        >
          <Box
            component="span"
            sx={{
              color: "#17243D",
              fontWeight: 800,
            }}
          >
            {startIndex}–{endIndex}
          </Box>{" "}
          of{" "}
          <Box
            component="span"
            sx={{
              color: "#17243D",
              fontWeight: 800,
            }}
          >
            {totalItems}
          </Box>{" "}
          users
        </Typography>

        {/* PREVIOUS / NEXT BUTTONS */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.2,
          }}
        >
          <Button
            disabled={isLoading || page <= 1}
            onClick={() => dispatch(setPage(page - 1))}
            startIcon={<FiChevronLeft size={17} />}
            sx={{
              px: 2,
              py: 0.9,
              minWidth: 105,
              borderRadius: "10px",
              textTransform: "none",
              fontFamily: "'Poppins', sans-serif",
              fontSize: "12px",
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
            }}
          >
            {page}
          </Box>

          <Button
            disabled={isLoading || page >= totalPages}
            onClick={() => dispatch(setPage(page + 1))}
            endIcon={<FiChevronRight size={17} />}
            sx={{
              px: 2,
              py: 0.9,
              minWidth: 105,
              borderRadius: "10px",
              textTransform: "none",
              fontFamily: "'Poppins', sans-serif",
              fontSize: "12px",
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
