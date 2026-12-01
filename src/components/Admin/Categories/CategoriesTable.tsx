import { useEffect } from "react";

import {
  Alert,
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
import { FiLayers, FiChevronLeft, FiChevronRight } from "react-icons/fi";

import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  deleteCategoryThunk,
  getAdminCategoriesThunk,
  handleEditCategoryDialog,
  statusChangeCategoryThunk,
  setLimit,
  setNext,
  setPrev,
} from "../../../store/slice/admin/category.slice";

import CategoryCard from "./CategoryCard";
import type { Category } from "../../../types/interface/Admin/category.interface";

const CategoryTable = () => {
  const dispatch = useAppDispatch();

  const { isLoading, isError, adminCategories, pagination, searchTerm } =
    useAppSelector((state) => state.category);

  useEffect(() => {
    dispatch(
      getAdminCategoriesThunk({
        page: pagination.page,
        limit: pagination.limit,
      }),
    );
  }, [dispatch, pagination.page, pagination.limit]);

  const handleEditMode = (item: Category) => {
    dispatch(handleEditCategoryDialog(item));
  };

  const handleDelete = async (item: Category) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.name}"?`,
    );

    if (!confirmed) return;

    try {
      await dispatch(
        deleteCategoryThunk({
          id: item.$id,
          imageId: item.imageId,
        }),
      ).unwrap();

      toast.success("Category deleted successfully.");
      const remainingItems = pagination.totalItems - 1;

      const lastPage = Math.max(
        1,
        Math.ceil(remainingItems / pagination.limit),
      );

      const targetPage = Math.min(pagination.page, lastPage);

      if (targetPage < pagination.page) {
        dispatch(setPrev());
      }

      dispatch(
        getAdminCategoriesThunk({
          page: targetPage,
          limit: pagination.limit,
        }),
      );
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Unable to delete category. Please try again.",
      );
    }
  };

  const handleStatusChange = async (item: Category) => {
    try {
      await dispatch(
        statusChangeCategoryThunk({
          id: item.$id,
          isPublished: item.isPublished,
        }),
      ).unwrap();

      toast.success(
        item.isPublished
          ? "Category unpublished successfully."
          : "Category published successfully.",
      );
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Unable to update category status.",
      );
    }
  };

  const filteredCategories = (adminCategories ?? []).filter((item: Category) =>
    `${item.name} ${item.description}`
      .toLowerCase()
      .includes((searchTerm || "").toLowerCase()),
  );

  return (
    <Box sx={{ width: "100%" }}>
      {/* Category Table */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          mt: 3,
          border: "1px solid #E8EAF0",
          borderRadius: "18px",
          overflowX: "auto",
          overflowY: "hidden",
          backgroundColor: "#FFFFFF",
          boxShadow: "0 5px 22px rgba(23,36,61,0.035)",
        }}
      >
        <Table sx={{ minWidth: 850 }}>
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: "#17243D",
                "& th": {
                  color: "#E8ECF3",
                  fontWeight: 700,
                  fontSize: 11,
                  letterSpacing: "0.7px",
                  textTransform: "uppercase",
                  py: 2.2,
                  px: 2.5,
                  borderBottom: "none",
                  whiteSpace: "nowrap",
                },
              }}
            >
              {["Image", "Category", "Description", "Status", "Actions"].map(
                (heading) => (
                  <TableCell key={heading}>{heading}</TableCell>
                ),
              )}
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 7 }}>
                  <CircularProgress size={29} sx={{ color: "#B18C43" }} />
                  <Typography
                    fontSize={12}
                    color="#8993A5"
                    mt={1.5}
                    fontWeight={500}
                  >
                    Loading categories...
                  </Typography>
                </TableCell>
              </TableRow>
            ) : isError ? (
              <TableRow>
                <TableCell colSpan={5} sx={{ p: 2.5 }}>
                  <Alert severity="error">{isError}</Alert>
                </TableCell>
              </TableRow>
            ) : filteredCategories.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 8 }}>
                  <Box
                    sx={{
                      width: 55,
                      height: 55,
                      borderRadius: "16px",
                      backgroundColor: "#F5F0E4",
                      color: "#A8873D",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 1.5,
                      fontSize: 23,
                    }}
                  >
                    <FiLayers />
                  </Box>

                  <Typography fontSize={14} fontWeight={700} color="#17243D">
                    No categories found
                  </Typography>

                  <Typography fontSize={12} color="#8993A5" mt={0.6}>
                    Create a category to see it listed here.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredCategories.map((item) => (
                <CategoryCard
                  key={item.$id}
                  item={item}
                  handleEditMode={handleEditMode}
                  handleDelete={handleDelete}
                  handleStatusChange={handleStatusChange}
                />
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Custom Pagination */}
      <Paper
        elevation={0}
        sx={{
          mt: 2,
          px: { xs: 1.5, sm: 2.5 },
          py: 2,
          borderRadius: "16px",
          border: "1px solid #E8EAF0",
          backgroundColor: "#FFFFFF",
        }}
      >
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={2}
        >
          {/* Rows Per Page */}
          <Box display="flex" alignItems="center" gap={1.5}>
            <Box
              sx={{
                width: 37,
                height: 37,
                borderRadius: "11px",
                backgroundColor: "#F5F0E4",
                color: "#A8873D",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FiLayers size={17} />
            </Box>

            <Box>
              <Typography
                fontSize={10}
                color="#9299A6"
                fontWeight={700}
                letterSpacing="0.6px"
              >
                DISPLAY
              </Typography>

              <Box display="flex" alignItems="center" gap={0.8}>
                <Typography fontSize={12} color="#17243D" fontWeight={600}>
                  Rows per page
                </Typography>

                <Select
                  size="small"
                  value={pagination.limit}
                  onChange={(event) =>
                    dispatch(setLimit(Number(event.target.value)))
                  }
                  sx={{
                    minWidth: 65,
                    height: 29,
                    borderRadius: "8px",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#17243D",
                    backgroundColor: "#FAFAF8",
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#E7E8E3",
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#DDBE70",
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
            </Box>
          </Box>

          {/* Page Information */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              px: 1.7,
              py: 1,
              borderRadius: "10px",
              backgroundColor: "#F7F8FA",
              border: "1px solid #ECEEF2",
            }}
          >
            <Typography fontSize={11} color="#8993A5">
              Page
            </Typography>

            <Typography fontSize={12} fontWeight={800} color="#17243D">
              {pagination.page}
            </Typography>

            <Typography fontSize={11} color="#A0A6B0">
              /
            </Typography>

            <Typography fontSize={12} fontWeight={700} color="#8993A5">
              {Math.max(1, pagination.totalPages)}
            </Typography>

            <Box
              sx={{
                width: "1px",
                height: 17,
                backgroundColor: "#DDE1E8",
                mx: 0.5,
              }}
            />

            <Typography fontSize={11} color="#8993A5" fontWeight={600}>
              {pagination.totalItems} categories
            </Typography>
          </Box>

          {/* Previous / Next */}
          <Box display="flex" alignItems="center" gap={1}>
            <Button
              disabled={pagination.page <= 1 || isLoading}
              onClick={() => dispatch(setPrev())}
              startIcon={<FiChevronLeft size={15} />}
              sx={{
                minWidth: 105,
                height: 38,
                px: 1.5,
                borderRadius: "10px",
                border: "1px solid #E5E8ED",
                backgroundColor: "#FFFFFF",
                color: "#526078",
                fontSize: 11,
                fontWeight: 700,
                textTransform: "none",
                transition: "all 0.2s ease",
                "&:hover": {
                  backgroundColor: "#F5F0E4",
                  borderColor: "#DDBE70",
                  color: "#94702C",
                },
                "&.Mui-disabled": {
                  borderColor: "#F0F1F3",
                  color: "#C3C7CE",
                  backgroundColor: "#FAFAFA",
                },
              }}
            >
              Previous
            </Button>

            <Button
              disabled={pagination.page >= pagination.totalPages || isLoading}
              onClick={() => dispatch(setNext())}
              endIcon={<FiChevronRight size={15} />}
              sx={{
                minWidth: 85,
                height: 38,
                px: 1.7,
                borderRadius: "10px",
                backgroundColor: "#17243D",
                color: "#FFFFFF",
                fontSize: 11,
                fontWeight: 700,
                textTransform: "none",
                boxShadow: "0 3px 9px rgba(23,36,61,0.13)",
                transition: "all 0.2s ease",
                "&:hover": {
                  backgroundColor: "#263B60",
                  boxShadow: "0 5px 13px rgba(23,36,61,0.18)",
                },
                "&.Mui-disabled": {
                  backgroundColor: "#ECEEF2",
                  color: "#B7BDC7",
                  boxShadow: "none",
                },
              }}
            >
              Next
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default CategoryTable;
