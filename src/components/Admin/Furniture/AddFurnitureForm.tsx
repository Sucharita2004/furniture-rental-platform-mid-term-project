import {
  Box,
  MenuItem,
  TextField,
  Typography,
  CircularProgress,
} from "@mui/material";

import type {
  FurnitureFormProps,
  FurnitureFormValue,
} from "../../../types/interface/Admin/AdminFurniture.interface";

const FurnitureForm = ({
  value,
  onChange,
  categories,
  isEdit = false,
  isLoading = false,
}: FurnitureFormProps) => {
  const handleChange = (
    field: keyof FurnitureFormValue,
    fieldValue: string,
  ) => {
    onChange({
      ...value,
      [field]: fieldValue,
    });
  };

  const fieldStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 2,
      backgroundColor: "#FFFFFF",
      color: "#17243D",
      "& fieldset": {
        borderColor: "#E3E6EB",
      },
      "&:hover fieldset": {
        borderColor: "#DDBE70",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#B28A36",
      },
    },

    "& .MuiInputLabel-root.Mui-focused": {
      color: "#98752D",
    },

    "& .MuiInputBase-input": {
      color: "#17243D",
    },
  };

  const activeCategories = categories.filter(
    (category) => category.isPublished,
  );

  const selectedCategory = categories.find(
    (category) => category.$id === value.categoryId,
  );

  const displayCategories = isEdit
    ? [
        ...activeCategories.filter(
          (category) => category.$id !== value.categoryId,
        ),
        ...(selectedCategory ? [selectedCategory] : []),
      ]
    : activeCategories;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
      {/* Furniture Name */}
      <Box>
        <Typography
          sx={{
            fontSize: 13,
            fontWeight: 700,
            color: "#17243D",
            mb: 1,
          }}
        >
          Furniture Name
        </Typography>

        <TextField
          fullWidth
          size="small"
          placeholder="e.g. Modern Sofa"
          value={value.name}
          onChange={(event) => handleChange("name", event.target.value)}
          sx={fieldStyle}
        />
      </Box>

      {/* Furniture Category */}
      <Box>
        <Typography
          sx={{
            fontSize: 13,
            fontWeight: 700,
            color: "#17243D",
            mb: 1,
          }}
        >
          Furniture Category
        </Typography>

        <TextField
          select
          fullWidth
          size="small"
          value={value.categoryId || ""}
          onChange={(event) => handleChange("categoryId", event.target.value)}
          sx={fieldStyle}
          disabled={isLoading}
          SelectProps={{
            displayEmpty: true,
          }}
        >
          <MenuItem value="" disabled>
            {isLoading ? "Loading categories..." : "Select a category"}
          </MenuItem>

          {displayCategories.map((category) => (
            <MenuItem key={category.$id} value={category.$id}>
              {category.name}
              {!category.isPublished && isEdit ? " (Inactive)" : ""}
            </MenuItem>
          ))}

          {!isLoading && displayCategories.length === 0 && (
            <MenuItem value="" disabled>
              No categories available
            </MenuItem>
          )}
        </TextField>

        {isLoading && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
            <CircularProgress size={14} sx={{ color: "#B28A36" }} />
            <Typography sx={{ fontSize: 12, color: "#777" }}>
              Loading categories...
            </Typography>
          </Box>
        )}
      </Box>

      {/* Price and Stock */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
          },
          gap: 2,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 700,
              color: "#17243D",
              mb: 1,
            }}
          >
            Price Per Day
          </Typography>

          <TextField
            fullWidth
            size="small"
            type="number"
            placeholder="e.g. 500"
            value={value.pricePerDay}
            onChange={(event) =>
              handleChange("pricePerDay", event.target.value)
            }
            sx={fieldStyle}
          />
        </Box>

        <Box>
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 700,
              color: "#17243D",
              mb: 1,
            }}
          >
            Stock Quantity
          </Typography>

          <TextField
            fullWidth
            size="small"
            type="number"
            placeholder="e.g. 10"
            value={value.stock}
            onChange={(event) => handleChange("stock", event.target.value)}
            sx={fieldStyle}
          />
        </Box>
      </Box>

      {/* Description */}
      <Box>
        <Typography
          sx={{
            fontSize: 13,
            fontWeight: 700,
            color: "#17243D",
            mb: 1,
          }}
        >
          Description
        </Typography>

        <TextField
          fullWidth
          multiline
          minRows={3}
          placeholder="Write a short description about this furniture..."
          value={value.description}
          onChange={(event) => handleChange("description", event.target.value)}
          sx={fieldStyle}
        />
      </Box>

      {/* Information */}
      <Box
        sx={{
          backgroundColor: "#F8F6F0",
          border: "1px solid #EEE7D7",
          borderRadius: 2,
          p: 2,
        }}
      >
        <Typography
          sx={{
            color: "#8C7137",
            fontSize: 12,
            lineHeight: 1.7,
          }}
        >
          Add accurate furniture details, pricing and category information so
          customers can easily discover the right furniture for their needs.
        </Typography>
      </Box>
    </Box>
  );
};

export default FurnitureForm;
