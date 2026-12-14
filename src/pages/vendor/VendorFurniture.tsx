import { useEffect } from "react";

import {
  Box,
  InputAdornment,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import {
  FiSearch,
  FiPackage,
  FiSliders,
  FiLayers,
} from "react-icons/fi";

import VendorPageHeader from "../../components/vendor/Furniture/VendorPageHeader";
import VendorFurnitureTable from "../../components/vendor/Furniture/VendorFurnitureTable";
import VendorFurnitureDialog from "../../components/vendor/Furniture/VendorFurnitureDialog";

import {
  getVendorFurnitureThunk,
  setVendorFurnitureSearch,
  setVendorFurnitureAvailability,
} from "../../store/slice/vendor/vendorFurniture.slice";

import { getAllAdminCategoriesThunk } from "../../store/slice/admin/category.slice";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

const VendorFurniture = () => {
  const dispatch = useAppDispatch();

  const {
    isLoading,
    page,
    limit,
    searchTerm,
    availabilityFilter,
    total,
  } = useAppSelector((state) => state.vendorFurniture);

  const categories = useAppSelector(
    (state) => state.category.allCategories,
  );

  useEffect(() => {
    dispatch(getAllAdminCategoriesThunk());
  }, [dispatch]);

  useEffect(() => {
    dispatch(
      getVendorFurnitureThunk({
        page,
        limit,
        searchTerm,
        availabilityFilter,
      }),
    );
  }, [dispatch, page, limit, searchTerm, availabilityFilter]);

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        maxWidth: "100%",
        pb: { xs: 2, sm: 4 },
        overflow: "hidden",
      }}
    >
      <VendorPageHeader
        eyebrow="VENDOR WORKSPACE"
        title="My Furniture"
        description="Manage your collection, organise your catalogue and keep every rental item up to date."
        actionLabel="Add New Furniture"
      />

      {/* Overview */}
      <Box
        sx={{
          mt: { xs: 2.5, sm: 3.5 },
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
          },
          gap: { xs: 1.5, sm: 2 },
        }}
      >
        {/* Total Furniture */}
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            gap: { xs: 1.5, sm: 2 },
            p: { xs: 2, sm: 2.5 },
            minWidth: 0,
            borderRadius: 3,
            background:
              "linear-gradient(115deg, #17243D 0%, #263B5E 100%)",
            color: "#FFFFFF",
            boxShadow: "0 12px 28px rgba(23,36,61,0.12)",
            "&::after": {
              content: '""',
              position: "absolute",
              width: 125,
              height: 125,
              borderRadius: "50%",
              border: "1px solid rgba(221,190,112,0.22)",
              right: -35,
              top: -55,
            },
          }}
        >
          <Box
            sx={{
              width: { xs: 42, sm: 48 },
              height: { xs: 42, sm: 48 },
              display: "grid",
              placeItems: "center",
              borderRadius: 2.5,
              color: "#E5C46B",
              backgroundColor: "rgba(229,196,107,0.14)",
              flexShrink: 0,
            }}
          >
            <FiPackage size={22} />
          </Box>

          <Box sx={{ position: "relative", zIndex: 1, minWidth: 0 }}>
            <Typography
              fontSize={11}
              fontWeight={800}
              letterSpacing={1.5}
              color="#DDBE70"
              textTransform="uppercase"
            >
              Catalogue records
            </Typography>

            <Typography
              fontSize={{ xs: 23, sm: 25 }}
              fontWeight={800}
              mt={0.3}
            >
              {total}
            </Typography>

            <Typography
              fontSize={12}
              color="rgba(255,255,255,0.68)"
            >
              Total furniture in your collection
            </Typography>
          </Box>
        </Box>

        {/* Categories */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1.5, sm: 2 },
            p: { xs: 2, sm: 2.5 },
            minWidth: 0,
            borderRadius: 3,
            backgroundColor: "#F7F1E5",
            border: "1px solid #E8DCC3",
            boxShadow: "0 8px 24px rgba(23,36,61,0.045)",
          }}
        >
          <Box
            sx={{
              width: { xs: 42, sm: 48 },
              height: { xs: 42, sm: 48 },
              display: "grid",
              placeItems: "center",
              borderRadius: 2.5,
              color: "#A47B2E",
              backgroundColor: "#EDE1C7",
              flexShrink: 0,
            }}
          >
            <FiLayers size={22} />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              fontSize={11}
              fontWeight={800}
              letterSpacing={1.5}
              color="#92712F"
              textTransform="uppercase"
            >
              Categories
            </Typography>

            <Typography
              fontSize={{ xs: 23, sm: 25 }}
              fontWeight={800}
              color="#17243D"
              mt={0.3}
            >
              {categories.length}
            </Typography>

            <Typography fontSize={12} color="#858B96">
              Available category records
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Search and Filters */}
      <Box
        sx={{
          mt: { xs: 2.5, sm: 3 },
          mb: 2,
          p: { xs: 1.75, sm: 2.5 },
          minWidth: 0,
          borderRadius: 2.5,
          backgroundColor: "#F8F5EE",
          border: "1px solid #E8DFC9",
          boxShadow: "0 8px 24px rgba(23,36,61,0.035)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1.5,
            mb: 2,
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Box display="flex" alignItems="center" gap={1}>
              <FiSliders color="#B18C43" size={17} />

              <Typography
                fontSize={15}
                fontWeight={800}
                color="#17243D"
              >
                Catalogue filters
              </Typography>
            </Box>

            <Typography fontSize={12} color="#858B96" mt={0.4}>
              Find and organise your furniture items
            </Typography>
          </Box>

          <Typography
            fontSize={11}
            fontWeight={700}
            color="#92712F"
            sx={{
              px: 1.3,
              py: 0.7,
              borderRadius: 5,
              backgroundColor: "#EDE1C7",
              border: "1px solid #E3D5B8",
              whiteSpace: "nowrap",
            }}
          >
            {total} RECORDS
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              sm: "minmax(0, 1fr) 210px",
            },
            gap: 1.5,
            width: "100%",
          }}
        >
          <TextField
            fullWidth
            size="small"
            placeholder="Search by furniture name..."
            value={searchTerm}
            onChange={(event) =>
              dispatch(setVendorFurnitureSearch(event.target.value))
            }
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <FiSearch size={17} color="#A47B2E" />
                </InputAdornment>
              ),
            }}
            sx={{
              minWidth: 0,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#FFFFFF",
                minHeight: 44,
                "& fieldset": {
                  borderColor: "#E4DCCB",
                },
                "&:hover fieldset": {
                  borderColor: "#C5A65F",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#B18C43",
                },
              },
              "& input": {
                fontSize: 13,
                color: "#17243D",
              },
            }}
          />

          <TextField
            select
            fullWidth
            size="small"
            value={availabilityFilter}
            onChange={(event) =>
              dispatch(setVendorFurnitureAvailability(event.target.value))
            }
            sx={{
              minWidth: 0,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#FFFFFF",
                minHeight: 44,
                "& fieldset": {
                  borderColor: "#E4DCCB",
                },
                "&:hover fieldset": {
                  borderColor: "#C5A65F",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#B18C43",
                },
              },
              "& .MuiSelect-select": {
                fontSize: 13,
                fontWeight: 600,
                color: "#17243D",
              },
            }}
          >
            <MenuItem value="All">All Items</MenuItem>
            <MenuItem value="Available">Available</MenuItem>
            <MenuItem value="Unavailable">Unavailable</MenuItem>
          </TextField>
        </Box>
      </Box>

      {/* Furniture Inventory */}
      <Box
        sx={{
          width: "100%",
          minWidth: 0,
          borderRadius: 2.5,
          overflow: "hidden",
          backgroundColor: "#F5F0E5",
          border: "1px solid #E3D5B8",
          boxShadow: "0 10px 30px rgba(23,36,61,0.07)",
        }}
      >
        {/* Inventory Heading */}
        <Box
          sx={{
            px: { xs: 1.75, sm: 2.5 },
            py: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 1.5,
            background:
              "linear-gradient(110deg, #17243D 0%, #263B5E 100%)",
            borderBottom: "1px solid #B18C43",
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              fontSize={15}
              fontWeight={800}
              color="#FFFFFF"
            >
              Furniture inventory
            </Typography>

            <Typography
              fontSize={11}
              color="#D7DCE5"
              mt={0.3}
            >
              Your listed furniture and rental details
            </Typography>
          </Box>

          <Box
            sx={{
              px: 1.3,
              py: 0.7,
              flexShrink: 0,
              borderRadius: 1.5,
              backgroundColor: "rgba(221,190,112,0.16)",
              color: "#E5C46B",
              border: "1px solid rgba(221,190,112,0.35)",
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: 0.5,
              whiteSpace: "nowrap",
            }}
          >
            {isLoading ? "LOADING" : "LIVE LIST"}
          </Box>
        </Box>

        {/* Inventory Content */}
        {isLoading ? (
          <Box
            sx={{
              minHeight: 220,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1.2,
              backgroundColor: "#F5F0E5",
            }}
          >
            <Box
              sx={{
                width: 34,
                height: 34,
                border: "3px solid #E3D5B8",
                borderTopColor: "#B18C43",
                borderRadius: "50%",
                animation: "vendorFurnitureSpin 0.8s linear infinite",
                "@keyframes vendorFurnitureSpin": {
                  to: {
                    transform: "rotate(360deg)",
                  },
                },
              }}
            />

            <Typography
              fontSize={13}
              color="#858B96"
              fontWeight={600}
            >
              Loading your furniture...
            </Typography>
          </Box>
        ) : (
          <VendorFurnitureTable />
        )}
      </Box>

      <VendorFurnitureDialog />
    </Box>
  );
};

export default VendorFurniture;