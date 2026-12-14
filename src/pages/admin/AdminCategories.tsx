import {
  Box,
  Button,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";

import { FiPlus, FiSearch, FiLayers } from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import {
  handleOpenCategoryDialog,
  setCategorySearch,
} from "../../store/slice/admin/category.slice";

import CategoryTable from "../../components/Admin/Categories/CategoriesTable";
import CategoryDailog from "../../components/Admin/Categories/CategoryDialog";

const AdminCategories = () => {
  const dispatch = useAppDispatch();

  const searchTerm = useAppSelector((state) => state.category.searchTerm);

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
        minHeight: "100vh",
        boxSizing: "border-box",
        backgroundColor: "#F6F7F9",
        p: {
          xs: 1.25,
          sm: 2,
          md: 2.5,
          lg: 3.5,
        },
        overflowX: "hidden",
      }}
    >
      {/* PAGE HEADER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: {
            xs: "stretch",
            md: "center",
          },
          flexDirection: {
            xs: "column",
            md: "row",
          },
          gap: 2,
          mb: {
            xs: 2,
            md: 3,
          },
        }}
      >
        {/* TITLE */}
        <Box sx={{ minWidth: 0 }}>
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <FiLayers color="#A8873D" size={18} />

            <Typography
              fontSize={12}
              fontWeight={700}
              color="#A8873D"
              letterSpacing="1px"
            >
              INVENTORY MANAGEMENT
            </Typography>
          </Box>

          <Typography
            sx={{
              fontSize: {
                xs: 21,
                sm: 25,
                md: 28,
              },
              fontWeight: 800,
              color: "#17243D",
              letterSpacing: "-0.7px",
              lineHeight: 1.3,
            }}
          >
            Categories Management
          </Typography>

          <Typography
            sx={{
              fontSize: {
                xs: 12,
                sm: 13,
              },
              color: "#8993A5",
              mt: 0.6,
            }}
          >
            Organize and manage your furniture categories.
          </Typography>
        </Box>

        {/* ADD CATEGORY BUTTON */}
        <Button
          variant="contained"
          startIcon={<FiPlus size={17} />}
          onClick={() => dispatch(handleOpenCategoryDialog())}
          sx={{
            alignSelf: {
              xs: "stretch",
              md: "center",
            },
            width: {
              xs: "100%",
              sm: "fit-content",
            },
            minWidth: {
              sm: 150,
            },
            backgroundColor: "#17243D",
            color: "#FFFFFF",
            px: 2.5,
            py: 1.2,
            borderRadius: "9px",
            textTransform: "none",
            fontWeight: 700,
            fontSize: 13,
            boxShadow: "none",
            whiteSpace: "nowrap",
            "&:hover": {
              backgroundColor: "#263957",
              boxShadow: "none",
            },
          }}
        >
          Add Category
        </Button>
      </Box>

      {/* SEARCH AND CATEGORY INFO */}
      <Box
        sx={{
          backgroundColor: "#FFFFFF",
          border: "1px solid #E9ECF2",
          borderRadius: {
            xs: "11px",
            sm: "14px",
          },
          p: {
            xs: 1.5,
            sm: 2,
          },
          display: "flex",
          alignItems: {
            xs: "stretch",
            sm: "center",
          },
          justifyContent: "space-between",
          flexDirection: {
            xs: "column",
            sm: "row",
          },
          gap: 2,
          mb: 2,
        }}
      >
        {/* CATEGORY INFO */}
        <Box sx={{ minWidth: 0 }}>
          <Typography fontSize={14} fontWeight={700} color="#17243D">
            All Categories
          </Typography>

          <Typography
            sx={{
              fontSize: 11.5,
              color: "#8993A5",
              mt: 0.4,
            }}
          >
            Browse, edit, publish or remove your categories.
          </Typography>
        </Box>

        {/* SEARCH */}
        <TextField
          fullWidth
          size="small"
          placeholder="Search categories..."
          value={searchTerm}
          onChange={(event) => dispatch(setCategorySearch(event.target.value))}
          sx={{
            width: {
              xs: "100%",
              sm: 260,
              md: 280,
            },
            flexShrink: 0,
            "& .MuiOutlinedInput-root": {
              borderRadius: "9px",
              backgroundColor: "#FAFBFC",
              fontSize: 12,
              "&:hover fieldset": {
                borderColor: "#B18C43",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#17243D",
              },
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <FiSearch size={16} color="#8993A5" />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>

      {/* CATEGORY TABLE */}
      <Box
        sx={{
          width: "100%",
          minWidth: 0,
          overflowX: "auto",
          borderRadius: "12px",
        }}
      >
        <CategoryTable />
      </Box>

      {/* CATEGORY DIALOG */}
      <CategoryDailog />
    </Box>
  );
};

export default AdminCategories;
