
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  Button,
  MenuItem,
} from "@mui/material";

import {
  FiSearch,
  FiPlus,
  FiFilter,
  FiArrowUpRight,
  FiLayers,
} from "react-icons/fi";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  openFurnitureDialog,
  setFurnitureSearchTerm,
  setFurnitureCategoryFilter,
  setFurnitureStatusFilter,
} from "../../../store/slice/admin/adminFurniture.slice";

import { getAdminCategoriesThunk } from "../../../store/slice/admin/category.slice";

const FurnitureHeader = () => {
  const dispatch = useAppDispatch();

  const {
    searchTerm,
    categoryFilter,
    statusFilter,
    pagination,
  } = useAppSelector((state) => state.adminFurniture);

  const categories = useAppSelector(
    (state) => state.category.adminCategories,
  );

  useEffect(() => {
    if (!categories?.length) {
      dispatch(getAdminCategoriesThunk({ page: 1, limit: 100 }));
    }
  }, [dispatch, categories?.length]);

  const fieldStyle = {
    "& .MuiOutlinedInput-root": {
      height: 47,
      borderRadius: "12px",
      backgroundColor: "#FFFFFF",
      color: "#17243D",
      fontSize: 12,
      "& fieldset": {
        borderColor: "#E8E1D5",
      },
      "&:hover fieldset": {
        borderColor: "#C5A45D",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#B18C43",
        borderWidth: "1px",
      },
    },
    "& .MuiSelect-select": {
      color: "#17243D",
      fontWeight: 600,
    },
  };

  return (
    <Box sx={{ mb: 3.5 }}>
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          borderRadius: { xs: "20px", md: "26px" },
          background:
            "linear-gradient(115deg, #142139 0%, #1C2E4A 58%, #30415A 100%)",
          px: { xs: 2.5, sm: 3.5, md: 5 },
          py: { xs: 3, md: 4.5 },
          mb: 2.5,
          minHeight: 205,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 3,
          flexWrap: "wrap",
          boxShadow: "0 16px 35px rgba(23,36,61,0.14)",
          "&::before": {
            content: '""',
            position: "absolute",
            width: 280,
            height: 280,
            border: "1px solid rgba(221,190,112,0.18)",
            borderRadius: "50%",
            right: { xs: -130, md: 90 },
            top: -150,
          },
          "&::after": {
            content: '""',
            position: "absolute",
            width: 190,
            height: 190,
            border: "1px solid rgba(221,190,112,0.13)",
            borderRadius: "50%",
            right: { xs: -90, md: 130 },
            bottom: -135,
          },
        }}
      >
        <Box sx={{ position: "relative", zIndex: 1, maxWidth: 540 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mb: 1.5,
            }}
          >
            <Box
              sx={{
                width: 28,
                height: 1,
                bgcolor: "#DDBE70",
              }}
            />
            <Typography
              sx={{
                color: "#DDBE70",
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: 2.5,
              }}
            >
              FURNIRENT / INVENTORY
            </Typography>
          </Box>

          <Typography
            sx={{
              color: "#FFFFFF",
              fontSize: { xs: 27, sm: 34, md: 40 },
              fontWeight: 800,
              letterSpacing: -1.3,
              lineHeight: 1.15,
            }}
          >
            Furniture
            <Box component="span" sx={{ color: "#DDBE70" }}>
              {" "}Studio.
            </Box>
          </Typography>

          <Typography
            sx={{
              mt: 1.2,
              color: "#C1CAD6",
              fontSize: 12,
              lineHeight: 1.8,
              maxWidth: 390,
            }}
          >
            Curate your collection, manage rental inventory and keep every
            furniture piece in its perfect place.
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mt: 2.5,
            }}
          >
            <FiLayers color="#DDBE70" size={15} />
            <Typography
              sx={{
                color: "#FFFFFF",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {pagination.totalItems} Furniture Items
            </Typography>
            <Typography sx={{ color: "#738198", fontSize: 12 }}>
              / Total collection
            </Typography>
          </Box>
        </Box>

        <Box sx={{ position: "relative", zIndex: 1 }}>
          <Button
            onClick={() => dispatch(openFurnitureDialog())}
            endIcon={<FiArrowUpRight size={17} />}
            startIcon={<FiPlus size={17} />}
            sx={{
              bgcolor: "#DDBE70",
              color: "#17243D",
              px: 2.5,
              py: 1.35,
              borderRadius: "11px",
              fontSize: 12,
              fontWeight: 800,
              textTransform: "none",
              whiteSpace: "nowrap",
              boxShadow: "0 7px 20px rgba(0,0,0,0.12)",
              "&:hover": {
                bgcolor: "#E9CE8B",
                transform: "translateY(-2px)",
              },
              transition: "all 0.25s ease",
            }}
          >
            Add New Furniture
          </Button>
        </Box>
      </Box>

      <Box
        sx={{
          background: "#FFFEFB",
          border: "1px solid #E9E2D6",
          borderRadius: "18px",
          p: { xs: 1.7, sm: 2.2 },
          boxShadow: "0 7px 22px rgba(43,48,57,0.035)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1,
            mb: 1.7,
          }}
        >
          <Typography
            sx={{
              color: "#17243D",
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 0.3,
            }}
          >
            Explore your inventory
          </Typography>

          <Typography
            sx={{
              color: "#A18A5D",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            SEARCH & FILTER
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              lg: "1.7fr 1fr 0.85fr",
            },
            gap: 1.3,
          }}
        >
          <TextField
            fullWidth
            size="small"
            value={searchTerm}
            onChange={(event) =>
              dispatch(setFurnitureSearchTerm(event.target.value))
            }
            placeholder="Search by furniture name or description..."
            sx={fieldStyle}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <FiSearch color="#B18C43" size={17} />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            select
            fullWidth
            size="small"
            value={categoryFilter}
            onChange={(event) =>
              dispatch(setFurnitureCategoryFilter(event.target.value))
            }
            sx={fieldStyle}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <FiFilter color="#B18C43" size={16} />
                </InputAdornment>
              ),
            }}
          >
            <MenuItem value="all">All Categories</MenuItem>
            {(categories ?? []).map((category) => (
              <MenuItem key={category.$id} value={category.$id}>
                {category.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            fullWidth
            size="small"
            value={statusFilter}
            onChange={(event) =>
              dispatch(setFurnitureStatusFilter(event.target.value))
            }
            sx={fieldStyle}
          >
            <MenuItem value="all">All Status</MenuItem>
            <MenuItem value="available">Available</MenuItem>
            <MenuItem value="unavailable">Unavailable</MenuItem>
          </TextField>
        </Box>
      </Box>
    </Box>
  );
};

export default FurnitureHeader;
