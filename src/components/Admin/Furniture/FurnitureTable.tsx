
import { useEffect } from "react";

import {
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import {
  FiChevronLeft,
  FiChevronRight,
  FiPackage,
} from "react-icons/fi";

import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import FurnitureRow from "./FurnitureRow";

import {
  deleteAdminFurnitureThunk,
  getAdminFurnitureThunk,
  setFurnitureLimit,
  setFurniturePage,
  setFurnitureApprovalFilter,
  editFurnitureDialog,
  reviewVendorFurnitureThunk,
} from "../../../store/slice/admin/adminFurniture.slice";

import type {
  AdminFurniture,
} from "../../../types/interface/Admin/AdminFurniture.interface";

type ApprovalFilter = "all" | "pending" | "approved" | "rejected";

const FurnitureTable = () => {
  const dispatch = useAppDispatch();

  const {
    adminFurniture,
    isLoading,
    searchTerm,
    categoryFilter,
    approvalFilter,
    pagination,
  } = useAppSelector((state) => state.adminFurniture);

  useEffect(() => {
    dispatch(
      getAdminFurnitureThunk({
        page: pagination.page,
        limit: pagination.limit,
        approvalStatus: approvalFilter,
      }),
    );
  }, [
    dispatch,
    pagination.page,
    pagination.limit,
    approvalFilter,
  ]);

  const filteredFurniture = (adminFurniture ?? []).filter((item) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      item.name.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search);

    const matchesCategory =
      categoryFilter === "all" ||
      item.categoryId === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const handleApprovalFilterChange = (value: ApprovalFilter) => {
    dispatch(setFurnitureApprovalFilter(value));
  };

  const handleDelete = async (item: AdminFurniture) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.name}"?`,
    );

    if (!confirmed) return;

    try {
      await dispatch(
        deleteAdminFurnitureThunk({
          id: item.$id,
          imageId: item.image,
        }),
      ).unwrap();

      toast.success("Furniture deleted successfully.");

      const remainingItems = Math.max(
        0,
        pagination.totalItems - 1,
      );

      const lastPage = Math.max(
        1,
        Math.ceil(remainingItems / pagination.limit),
      );

      const targetPage = Math.min(
        pagination.page,
        lastPage,
      );

      if (targetPage !== pagination.page) {
        dispatch(setFurniturePage(targetPage));
      } else {
        await dispatch(
          getAdminFurnitureThunk({
            page: targetPage,
            limit: pagination.limit,
            approvalStatus: approvalFilter,
          }),
        ).unwrap();
      }
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to delete furniture.",
      );
    }
  };

  const handleReview = async (
    item: AdminFurniture,
    status: "approved" | "rejected",
    rejectionReason = "",
  ) => {
    try {
      await dispatch(
        reviewVendorFurnitureThunk({
          rowId: item.$id,
          status,
          rejectionReason,
        }),
      ).unwrap();

      toast.success(
        status === "approved"
          ? "Furniture approved successfully."
          : "Furniture rejected successfully.",
      );

      await dispatch(
        getAdminFurnitureThunk({
          page: pagination.page,
          limit: pagination.limit,
          approvalStatus: approvalFilter,
        }),
      ).unwrap();
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Failed to update furniture approval.",
      );
    }
  };

  const startIndex =
    pagination.totalItems === 0
      ? 0
      : (pagination.page - 1) * pagination.limit + 1;

  const endIndex = Math.min(
    pagination.page * pagination.limit,
    pagination.totalItems,
  );

  const headings = [
    "COLLECTION",
    "FURNITURE DETAILS",
    "CATEGORY",
    "RENTAL PRICE",
    "STOCK",
    "AVAILABILITY",
    "APPROVAL STATUS",
    "ACTIONS",
  ];

  const columnWidths = [
    "85px",
    "170px",
    "125px",
    "110px",
    "75px",
    "115px",
    "145px",
    "100px",
  ];

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        minWidth: 0,
        overflow: "hidden",
        borderRadius: { xs: "13px", sm: "17px", md: "22px" },
        border: "1px solid #E8E1D5",
        background: "#FFFEFB",
        boxShadow: "0 12px 30px rgba(43,48,57,0.045)",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: { xs: 1.5, sm: 2.5, md: 3 },
          py: { xs: 1.5, sm: 2.2 },
          display: "flex",
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", sm: "row" },
          flexWrap: "wrap",
          gap: 1.5,
          borderBottom: "1px solid #EEE8DE",
        }}
      >
        <Box display="flex" alignItems="center" gap={1.3}>
          <Box
            sx={{
              width: { xs: 33, sm: 38 },
              height: { xs: 33, sm: 38 },
              borderRadius: "11px",
              display: "grid",
              placeItems: "center",
              bgcolor: "#F2EBDD",
              color: "#9D7837",
              flexShrink: 0,
            }}
          >
            <FiPackage size={18} />
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: { xs: 12, sm: 14 },
                fontWeight: 800,
                color: "#17243D",
              }}
            >
              Furniture Collection
            </Typography>

            <Typography
              sx={{
                fontSize: 10,
                color: "#929080",
                mt: 0.3,
              }}
            >
              Manage your rental products
            </Typography>
          </Box>
        </Box>

        <Box
          display="flex"
          alignItems="center"
          gap={1}
          flexWrap="wrap"
          width={{ xs: "100%", sm: "auto" }}
        >
          <Select
            size="small"
            value={approvalFilter}
            onChange={(event) =>
              handleApprovalFilterChange(
                event.target.value as ApprovalFilter,
              )
            }
            sx={{
              minWidth: { xs: 0, sm: 150 },
              flex: { xs: 1, sm: "initial" },
              height: 36,
              bgcolor: "#FFFFFF",
              borderRadius: "8px",
              fontSize: 11,
              fontWeight: 700,
              color: "#17243D",
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#E4DCCF",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#B18C43",
              },
            }}
          >
            <MenuItem value="all">All Status</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="approved">Approved</MenuItem>
            <MenuItem value="rejected">Rejected</MenuItem>
          </Select>

          <Box
            sx={{
              px: 1.5,
              py: 0.8,
              borderRadius: "8px",
              bgcolor: "#F5F1E8",
              flexShrink: 0,
            }}
          >
            <Typography
              sx={{
                color: "#8B6D32",
                fontSize: 10,
                fontWeight: 800,
                whiteSpace: "nowrap",
              }}
            >
              {pagination.totalItems} ITEMS
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Furniture Table */}
      <TableContainer
        sx={{
          width: "100%",
          overflowX: "auto",
          overflowY: "hidden",
          WebkitOverflowScrolling: "touch",
          "&::-webkit-scrollbar": {
            height: 6,
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#D8CBAF",
            borderRadius: 10,
          },
        }}
      >
        <Table
          sx={{
            minWidth: 925,
            tableLayout: "fixed",
            borderCollapse: "separate",
            borderSpacing: 0,
          }}
        >
          <TableHead>
            <TableRow sx={{ bgcolor: "#192942" }}>
              {headings.map((heading, index) => (
                <TableCell
                  key={heading}
                  sx={{
                    width: columnWidths[index],
                    py: { xs: 1.5, sm: 2.1 },
                    px: 1,
                    color: "#DDBE70",
                    fontSize: { xs: 8, sm: 9 },
                    fontWeight: 900,
                    letterSpacing: 0.5,
                    whiteSpace: "normal",
                    overflowWrap: "break-word",
                    borderBottom: "2px solid #B18C43",
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <Box py={7}>
                    <CircularProgress
                      size={30}
                      thickness={4}
                      sx={{ color: "#B18C43" }}
                    />

                    <Typography
                      mt={1.5}
                      fontSize={12}
                      color="#929080"
                    >
                      Preparing your collection...
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : filteredFurniture.length > 0 ? (
              filteredFurniture.map((item) => (
                <FurnitureRow
                  key={item.$id}
                  item={item}
                  onEdit={(selected) =>
                    dispatch(editFurnitureDialog(selected))
                  }
                  onDelete={handleDelete}
                  onReview={handleReview}
                />
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <Box py={7}>
                    <FiPackage size={30} color="#B18C43" />

                    <Typography
                      mt={1.5}
                      color="#17243D"
                      fontSize={13}
                      fontWeight={700}
                    >
                      No furniture found
                    </Typography>

                    <Typography
                      mt={0.5}
                      color="#929080"
                      fontSize={11}
                    >
                      Try changing your search or approval filter.
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box
        sx={{
          px: { xs: 1.5, sm: 2.5, md: 3 },
          py: { xs: 1.5, sm: 2 },
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1.5,
          flexWrap: "wrap",
          bgcolor: "#F8F5EF",
          borderTop: "1px solid #EEE8DE",
        }}
      >
        <Box display="flex" alignItems="center" gap={1}>
          <Typography
            fontSize={{ xs: 10, sm: 11 }}
            color="#77766E"
            whiteSpace="nowrap"
          >
            Rows per page
          </Typography>

          <Select
            size="small"
            value={pagination.limit}
            onChange={(event) =>
              dispatch(setFurnitureLimit(Number(event.target.value)))
            }
            sx={{
              height: 32,
              minWidth: 62,
              bgcolor: "#FFFFFF",
              borderRadius: "8px",
              fontSize: 11,
              color: "#17243D",
              "& fieldset": {
                borderColor: "#E4DCCF",
              },
            }}
          >
            {[5, 10, 15, 20].map((value) => (
              <MenuItem key={value} value={value}>
                {value}
              </MenuItem>
            ))}
          </Select>
        </Box>

        <Typography
          fontSize={{ xs: 10, sm: 11 }}
          color="#77766E"
          whiteSpace="nowrap"
        >
          <Box
            component="span"
            sx={{
              color: "#17243D",
              fontWeight: 800,
            }}
          >
            {startIndex}–{endIndex}
          </Box>
          {" "}of {pagination.totalItems}
        </Typography>

        <Box
          display="flex"
          gap={0.8}
          width={{ xs: "100%", sm: "auto" }}
        >
          <Button
            fullWidth
            disabled={isLoading || pagination.page <= 1}
            startIcon={<FiChevronLeft />}
            onClick={() =>
              dispatch(setFurniturePage(pagination.page - 1))
            }
            sx={{
              minWidth: { xs: 0, sm: 95 },
              border: "1px solid #E4DCCF",
              borderRadius: "9px",
              color: "#17243D",
              fontSize: 11,
              fontWeight: 700,
              textTransform: "none",
              "&:hover": {
                bgcolor: "#F0E9DB",
                borderColor: "#B18C43",
              },
            }}
          >
            Previous
          </Button>

          <Button
            fullWidth
            disabled={
              isLoading ||
              pagination.page >= pagination.totalPages
            }
            endIcon={<FiChevronRight />}
            onClick={() =>
              dispatch(setFurniturePage(pagination.page + 1))
            }
            sx={{
              minWidth: { xs: 0, sm: 80 },
              bgcolor: "#192942",
              color: "#FFFFFF",
              borderRadius: "9px",
              fontSize: 11,
              fontWeight: 700,
              textTransform: "none",
              "&:hover": {
                bgcolor: "#DDBE70",
                color: "#17243D",
              },
              "&.Mui-disabled": {
                bgcolor: "#E8E5DE",
                color: "#A7A49B",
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

export default FurnitureTable;
