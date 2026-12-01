
import {
  Box,
  Button,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";

import {
  FiPlus,
  FiSearch,
  FiLayers,
} from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { handleOpenCategoryDialog, setCategorySearch } from "../../store/slice/admin/category.slice";
import CategoryTable from "../../components/Admin/Categories/CategoriesTable";
import CategoryDailog from "../../components/Admin/Categories/CategoryDialog";



const AdminCategories = () => {
  const dispatch = useAppDispatch();

  const searchTerm = useAppSelector(
    (state) => state.category.searchTerm,
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#F6F7F9",
        p: { xs: 2, md: 3.5 },
      }}
    >
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", md: "center" }}
        flexDirection={{ xs: "column", md: "row" }}
        gap={2}
        mb={3}
      >
        <Box>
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
            fontSize={{ xs: 23, md: 28 }}
            fontWeight={800}
            color="#17243D"
            letterSpacing="-0.7px"
          >
            Categories Management
          </Typography>

          <Typography fontSize={13} color="#8993A5" mt={0.6}>
            Organize and manage your furniture categories.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<FiPlus size={17} />}
          onClick={() => dispatch(handleOpenCategoryDialog())}
          sx={{
            backgroundColor: "#17243D",
            color: "#FFFFFF",
            px: 2.5,
            py: 1.2,
            borderRadius: "9px",
            textTransform: "none",
            fontWeight: 700,
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#263957",
              boxShadow: "none",
            },
          }}
        >
          Add Category
        </Button>
      </Box>

      <Box
        sx={{
          backgroundColor: "#FFFFFF",
          border: "1px solid #E9ECF2",
          borderRadius: "14px",
          p: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Box>
          <Typography fontSize={14} fontWeight={700} color="#17243D">
            All Categories
          </Typography>
          <Typography fontSize={11.5} color="#8993A5" mt={0.4}>
            Browse, edit, publish or remove your categories.
          </Typography>
        </Box>

        <TextField
          size="small"
          placeholder="Search categories..."
          value={searchTerm}
          onChange={(event) =>
            dispatch(setCategorySearch(event.target.value))
          }
          sx={{
            width: { xs: "100%", sm: 260 },
            "& .MuiOutlinedInput-root": {
              borderRadius: "9px",
              backgroundColor: "#FAFBFC",
              fontSize: 12,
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

      <CategoryTable />

      <CategoryDailog />
    </Box>
  );
};

export default AdminCategories;
