
import { Box, MenuItem, TextField, Typography } from "@mui/material";

export interface CategoryFormValue {
  name: string;
  description: string;
  status: "Active" | "Inactive";
}

interface CategoryFormProps {
  value: CategoryFormValue;
  onChange: (value: CategoryFormValue) => void;
}

const CategoryForm = ({ value, onChange }: CategoryFormProps) => {
  const handleChange = (field: keyof CategoryFormValue, fieldValue: string) => {
    onChange({
      ...value,
      [field]: fieldValue,
    });
  };

  const fieldStyle = {
    width: "100%",
    "& .MuiOutlinedInput-root": {
      borderRadius: 2,
      backgroundColor: "#FFFFFF",
      fontSize: { xs: 13, sm: 14 },
      "& fieldset": { borderColor: "#E3E6EB" },
      "&:hover fieldset": { borderColor: "#DDBE70" },
      "&.Mui-focused fieldset": { borderColor: "#B28A36" },
    },
    "& .MuiInputLabel-root.Mui-focused": { color: "#98752D" },
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: { xs: 2, sm: 2.5 },
        width: "100%",
        minWidth: 0,
      }}
    >
      <Box sx={{ width: "100%" }}>
        <Typography
          sx={{
            fontSize: { xs: 12, sm: 13 },
            fontWeight: 700,
            color: "#17243D",
            mb: 1,
          }}
        >
          Category Name
        </Typography>

        <TextField
          fullWidth
          size="small"
          placeholder="e.g. Living Room"
          value={value.name}
          onChange={(event) => handleChange("name", event.target.value)}
          sx={fieldStyle}
        />
      </Box>

      <Box sx={{ width: "100%" }}>
        <Typography
          sx={{
            fontSize: { xs: 12, sm: 13 },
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
          placeholder="Write a short description about this category..."
          value={value.description}
          onChange={(event) => handleChange("description", event.target.value)}
          sx={fieldStyle}
        />
      </Box>

      <Box sx={{ width: "100%" }}>
        <Typography
          sx={{
            fontSize: { xs: 12, sm: 13 },
            fontWeight: 700,
            color: "#17243D",
            mb: 1,
          }}
        >
          Category Status
        </Typography>

        <TextField
          select
          fullWidth
          size="small"
          value={value.status}
          onChange={(event) => handleChange("status", event.target.value)}
          sx={fieldStyle}
        >
          <MenuItem value="Active">Active</MenuItem>
          <MenuItem value="Inactive">Inactive</MenuItem>
        </TextField>
      </Box>

      <Box
        sx={{
          backgroundColor: "#F8F6F0",
          border: "1px solid #EEE7D7",
          borderRadius: 2,
          p: { xs: 1.5, sm: 2 },
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <Typography
          sx={{
            color: "#8C7137",
            fontSize: { xs: 11, sm: 12 },
            lineHeight: 1.7,
          }}
        >
          Keep category names clear and easy to understand so customers can find
          furniture collections without confusion.
        </Typography>
      </Box>
    </Box>
  );
};

export default CategoryForm;
