
import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  setVendorFurniturePage,
  setVendorFurnitureLimit,
  openEditFurnitureDialog,
  deleteVendorFurnitureThunk,
} from "../../../store/slice/vendor/vendorFurniture.slice";

import {
  Box,
  Button,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import {
  FiPackage,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import { toast } from "sonner";

import VendorFurnitureRow from "./VendorFurnitureRow";

import type { VendorFurniture } from "../../../types/interface/vendor/VendorFurniture.interface";

const VendorFurnitureTable = () => {
  const dispatch = useAppDispatch();

  const { furniture, page, limit, total } = useAppSelector(
    (state) => state.vendorFurniture,
  );

  const categories = useAppSelector(
    (state) => state.category.allCategories,
  );

  const totalPages = Math.max(1, Math.ceil(total / limit));

  const startRecord = total === 0 ? 0 : (page - 1) * limit + 1;
  const endRecord = Math.min(page * limit, total);

  const getCategoryName = (categoryId: string) =>
    categories.find((category) => category.$id === categoryId)?.name ??
    "Unknown Category";

  const handleEdit = (item: VendorFurniture) => {
    dispatch(openEditFurnitureDialog(item));
  };

  const handleDelete = async (item: VendorFurniture) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${item.name}?`,
    );

    if (!confirmed) return;

    try {
      await dispatch(
        deleteVendorFurnitureThunk({
          furnitureId: item.$id,
          imageId: item.image,
        }),
      ).unwrap();

      toast.success("Furniture deleted successfully.");

      const nextPage =
        furniture.length === 1 && page > 1 ? page - 1 : page;

      dispatch(setVendorFurniturePage(nextPage));
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Unable to delete furniture.",
      );
    }
  };

  const handlePrevious = () => {
    if (page > 1) {
      dispatch(setVendorFurniturePage(page - 1));
    }
  };

  const handleNext = () => {
    if (page < totalPages) {
      dispatch(setVendorFurniturePage(page + 1));
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: "100%",
        borderRadius: 0,
        overflow: "hidden",
        backgroundColor: "#EAE9E3",
      }}
    >
      <TableContainer
        sx={{
          width: "100%",
          maxWidth: "100%",
          overflowX: "auto",
          overflowY: "hidden",
          backgroundColor: "#F0EFE9",
          WebkitOverflowScrolling: "touch",
          "&::-webkit-scrollbar": {
            height: 7,
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "#EAE9E3",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#C8C2B4",
            borderRadius: 5,
          },
        }}
      >
        <Table
          sx={{
            width: "100%",
            minWidth: { xs: 1050, sm: 1100, md: 1200 },
            tableLayout: "fixed",
            borderCollapse: "separate",
            borderSpacing: 0,
            "& th, & td": {
              px: { xs: 1, sm: 1.2 },
              overflow: "hidden",
            },
          }}
        >
          <colgroup>
            <col style={{ width: "90px" }} />
            <col style={{ width: "200px" }} />
            <col style={{ width: "150px" }} />
            <col style={{ width: "120px" }} />
            <col style={{ width: "90px" }} />
            <col style={{ width: "135px" }} />
            <col style={{ width: "155px" }} />
            <col style={{ width: "150px" }} />
          </colgroup>

          <TableHead>
            <TableRow
              sx={{
                backgroundColor: "#DDE1E5",
                "& th": {
                  borderBottom: "1px solid #C9CED4",
                  py: { xs: 1.5, sm: 1.8 },
                  color: "#465367",
                  fontSize: { xs: 8, sm: 9, md: 10 },
                  fontWeight: 800,
                  letterSpacing: 0.5,
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                  lineHeight: 1.4,
                  backgroundColor: "#DDE1E5",
                },
              }}
            >
              {[
                "Image",
                "Furniture details",
                "Category",
                "Price / day",
                "Stock",
                "Availability",
                "Approval Status",
                "Actions",
              ].map((heading) => (
                <TableCell key={heading}>{heading}</TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {furniture.length > 0 ? (
              furniture.map((item) => (
                <VendorFurnitureRow
                  key={item.$id}
                  item={item}
                  categoryName={getCategoryName(item.categoryId)}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={8}
                  align="center"
                  sx={{
                    py: 9,
                    borderBottom: "none",
                    backgroundColor: "#EAE9E3",
                  }}
                >
                  <Box
                    sx={{
                      width: 54,
                      height: 54,
                      display: "grid",
                      placeItems: "center",
                      mx: "auto",
                      mb: 1.5,
                      borderRadius: "12px",
                      backgroundColor: "#DDD8CA",
                      color: "#92712F",
                    }}
                  >
                    <FiPackage size={23} />
                  </Box>

                  <Typography
                    fontSize={14}
                    fontWeight={750}
                    color="#17243D"
                  >
                    No furniture found
                  </Typography>

                  <Typography
                    fontSize={12}
                    color="#777F8D"
                    mt={0.5}
                  >
                    Your furniture items will appear here.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box
        sx={{
          px: { xs: 1.5, sm: 2.5 },
          py: { xs: 1.5, sm: 2 },
          display: "flex",
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", sm: "row" },
          flexWrap: "wrap",
          gap: { xs: 1.5, sm: 2 },
          background:
            "linear-gradient(110deg, #E8E6DC 0%, #E2E1D9 100%)",
          borderTop: "1px solid #D2D0C6",
        }}
      >
        {/* Rows Per Page */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1.2,
          }}
        >
          <Typography
            fontSize={12}
            fontWeight={700}
            color="#626C7A"
            whiteSpace="nowrap"
          >
            Rows per page
          </Typography>

          <TextField
            select
            size="small"
            value={limit}
            onChange={(event) =>
              dispatch(setVendorFurnitureLimit(Number(event.target.value)))
            }
            sx={{
              width: 76,
              "& .MuiOutlinedInput-root": {
                borderRadius: "9px",
                backgroundColor: "#F8F6F0",
                fontSize: 12,
                fontWeight: 750,
                color: "#17243D",
                minHeight: 38,
                "& fieldset": {
                  borderColor: "#D5C9AE",
                },
                "&:hover fieldset": {
                  borderColor: "#B18C43",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#B18C43",
                  borderWidth: 1.5,
                },
              },
              "& .MuiSelect-icon": {
                color: "#92712F",
                fontSize: 19,
              },
            }}
            SelectProps={{
              IconComponent: FiChevronDown,
            }}
          >
            {[5, 10, 15, 20].map((value) => (
              <MenuItem key={value} value={value}>
                {value}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        {/* Record Information */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.8,
            justifyContent: { xs: "flex-start", sm: "center" },
          }}
        >
          <Typography
            fontSize={12}
            fontWeight={750}
            color="#17243D"
          >
            {startRecord}–{endRecord}
          </Typography>

          <Typography fontSize={11} color="#858B96">
            of {total} furniture
          </Typography>
        </Box>

        {/* Previous / Next Buttons */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: { xs: "space-between", sm: "flex-end" },
            gap: 1,
          }}
        >
          <Button
            variant="outlined"
            disabled={page <= 1}
            onClick={handlePrevious}
            startIcon={<FiChevronLeft size={16} />}
            sx={{
              minWidth: { xs: 38, sm: 104 },
              height: 39,
              px: { xs: 1, sm: 1.7 },
              borderRadius: "10px",
              borderColor: "#D3C9B6",
              color: "#596477",
              backgroundColor: "#F7F5EF",
              fontSize: 11,
              fontWeight: 750,
              textTransform: "none",
              transition: "all 0.2s ease",
              "&:hover": {
                borderColor: "#B18C43",
                color: "#17243D",
                backgroundColor: "#F0E8D7",
                transform: "translateY(-1px)",
              },
              "&.Mui-disabled": {
                color: "#B8B9B7",
                borderColor: "#DEDCD5",
                backgroundColor: "#EAE9E3",
              },
              "& .MuiButton-startIcon": {
                mr: { xs: 0, sm: 0.7 },
                ml: { xs: 0, sm: -0.5 },
              },
            }}
          >
            <Box
              component="span"
              sx={{ display: { xs: "none", sm: "inline" } }}
            >
              Previous
            </Box>
          </Button>

          <Box
            sx={{
              minWidth: 38,
              height: 39,
              px: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "10px",
              backgroundColor: "#17243D",
              color: "#E5C46B",
              border: "1px solid #263B5E",
              boxShadow: "0 4px 10px rgba(23,36,61,0.15)",
              fontSize: 12,
              fontWeight: 800,
            }}
          >
            {page}
            <Typography
              component="span"
              sx={{
                mx: 0.5,
                color: "rgba(255,255,255,0.45)",
                fontSize: 10,
              }}
            >
              /
            </Typography>
            {totalPages}
          </Box>

          <Button
            variant="contained"
            disabled={page >= totalPages || total === 0}
            onClick={handleNext}
            endIcon={<FiChevronRight size={16} />}
            sx={{
              minWidth: { xs: 38, sm: 90 },
              height: 39,
              px: { xs: 1, sm: 1.7 },
              borderRadius: "10px",
              background:
                "linear-gradient(110deg, #17243D 0%, #263B5E 100%)",
              color: "#FFFFFF",
              fontSize: 11,
              fontWeight: 750,
              textTransform: "none",
              boxShadow: "0 4px 12px rgba(23,36,61,0.15)",
              transition: "all 0.2s ease",
              "&:hover": {
                background:
                  "linear-gradient(110deg, #263B5E 0%, #354D73 100%)",
                boxShadow: "0 6px 15px rgba(23,36,61,0.22)",
                transform: "translateY(-1px)",
              },
              "&.Mui-disabled": {
                color: "#B8B9B7",
                background: "#EAE9E3",
                boxShadow: "none",
              },
              "& .MuiButton-endIcon": {
                ml: { xs: 0, sm: 0.7 },
                mr: { xs: 0, sm: -0.5 },
              },
            }}
          >
            <Box
              component="span"
              sx={{ display: { xs: "none", sm: "inline" } }}
            >
              Next
            </Box>
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default VendorFurnitureTable;
