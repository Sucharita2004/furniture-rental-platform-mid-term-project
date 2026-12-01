
import { useState, type ChangeEvent } from "react";

import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import {
  FiImage,
  FiPlus,
  FiX,
} from "react-icons/fi";

export interface FurnitureFormData {
  name: string;
  categoryId: string;
  pricePerDay: string;
  stock: string;
  image: File;
}

interface AddFurnitureFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: FurnitureFormData) => void;
}

type FieldName = "name" | "categoryId" | "pricePerDay" | "stock";

interface DynamicField {
  name: FieldName;
  label: string;
  placeholder: string;
  type: "text" | "number" | "select";
  options?: string[];
}

const furnitureFields: DynamicField[] = [
  {
    name: "name",
    label: "Furniture Name",
    placeholder: "Enter furniture name",
    type: "text",
  },
  {
    name: "categoryId",
    label: "Category",
    placeholder: "Select category",
    type: "select",
    options: [
      "Living Room",
      "Bedroom",
      "Dining Room",
      "Workspace",
      "Outdoor",
    ],
  },
  {
    name: "pricePerDay",
    label: "Rental Price (Monthly)",
    placeholder: "Enter rental price",
    type: "number",
  },
  {
    name: "stock",
    label: "Available Stock",
    placeholder: "Enter stock quantity",
    type: "number",
  },
];

const initialValues = {
  name: "",
  categoryId: "",
  pricePerDay: "",
  stock: "",
};

const AddFurnitureForm = ({
  open,
  onClose,
  onSubmit,
}: AddFurnitureFormProps) => {
  const [formData, setFormData] = useState(initialValues);
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (name: FieldName, value: string) => {
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const handleImageChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((previous) => ({
        ...previous,
        image: "Please select a valid image.",
      }));
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));

    setErrors((previous) => ({
      ...previous,
      image: "",
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Furniture name is required.";
    }

    if (!formData.categoryId) {
      newErrors.categoryId = "Please select a category.";
    }

    if (
      !formData.pricePerDay ||
      Number(formData.pricePerDay) <= 0
    ) {
      newErrors.pricePerDay = "Enter a valid rental price.";
    }

    if (
      formData.stock === "" ||
      !Number.isInteger(Number(formData.stock)) ||
      Number(formData.stock) < 0
    ) {
      newErrors.stock = "Enter a valid stock quantity.";
    }

    if (!image) {
      newErrors.image = "Furniture image is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFormData(initialValues);
    setImage(null);
    setPreview("");
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = () => {
    if (!validateForm() || !image) return;

    onSubmit({
      ...formData,
      image,
    });

    resetForm();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: {
            borderRadius: "18px",
            overflow: "hidden",
            bgcolor: "#FFFFFF",
          },
        },
      }}
    >
      {/* Dialog Header */}
      <DialogTitle
        sx={{
          px: 3,
          py: 2.5,
          borderBottom: "1px solid #ECEEF2",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box>
          <Typography
            sx={{
              color: "#17243D",
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            Add New Furniture
          </Typography>

          <Typography
            sx={{
              color: "#9299A6",
              fontSize: 12,
              mt: 0.5,
            }}
          >
            Add a new item to your furniture inventory.
          </Typography>
        </Box>

        <IconButton
          onClick={handleClose}
          sx={{
            bgcolor: "#F4F5F7",
            color: "#657086",
            borderRadius: "9px",
            "&:hover": {
              bgcolor: "#FDECEC",
              color: "#D14343",
            },
          }}
        >
          <FiX size={19} />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        {/* Dynamic Form Fields */}
        <Box
          component="form"
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
            },
            gap: 2.2,
            mt: 1,
          }}
        >
          {furnitureFields.map((field) => (
            <Box
              key={field.name}
              sx={{
                gridColumn:
                  field.name === "name" ? "1 / -1" : "auto",
              }}
            >
              <Typography
                sx={{
                  mb: 0.8,
                  color: "#344054",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {field.label}
              </Typography>

              <TextField
                fullWidth
                size="small"
                select={field.type === "select"}
                type={
                  field.type === "number" ? "number" : "text"
                }
                placeholder={field.placeholder}
                value={formData[field.name]}
                onChange={(event) =>
                  handleChange(field.name, event.target.value)
                }
                error={Boolean(errors[field.name])}
                helperText={errors[field.name] || ""}
                slotProps={{
                  htmlInput:
                    field.name === "stock"
                      ? { min: 0, step: 1 }
                      : field.name === "pricePerDay"
                        ? { min: 1 }
                        : {},
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    bgcolor: "#FFFFFF",
                    fontSize: 13,
                    "& fieldset": {
                      borderColor: "#E5E7EB",
                    },
                    "&:hover fieldset": {
                      borderColor: "#B58B39",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#B58B39",
                    },
                  },
                  "& .MuiFormHelperText-root": {
                    ml: 0,
                    fontSize: 10,
                  },
                }}
              >
                {field.options?.map((option) => (
                  <MenuItem
                    key={option}
                    value={option}
                    sx={{ fontSize: 13 }}
                  >
                    {option}
                  </MenuItem>
                ))}
              </TextField>
            </Box>
          ))}
        </Box>

        {/* Image Upload */}
        <Box sx={{ mt: 2.5 }}>
          <Typography
            sx={{
              mb: 1,
              color: "#344054",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            Furniture Image
          </Typography>

          <Button
            component="label"
            fullWidth
            variant="outlined"
            sx={{
              minHeight: 125,
              borderRadius: "12px",
              borderStyle: "dashed",
              borderColor: errors.image ? "#D14343" : "#D8DCE3",
              color: "#64748B",
              textTransform: "none",
              display: "flex",
              flexDirection: "column",
              gap: 1,
              "&:hover": {
                borderColor: "#B58B39",
                bgcolor: "#FFFCF5",
              },
            }}
          >
            {preview ? (
              <Box
                component="img"
                src={preview}
                alt="Furniture preview"
                sx={{
                  width: 110,
                  height: 75,
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
            ) : (
              <FiImage size={26} />
            )}

            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              {preview ? "Change Image" : "Upload Furniture Image"}
            </Typography>

            <input
              hidden
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleImageChange}
            />
          </Button>

          {errors.image && (
            <Typography
              sx={{
                color: "#D14343",
                fontSize: 11,
                mt: 0.7,
              }}
            >
              {errors.image}
            </Typography>
          )}
        </Box>

        {/* Form Actions */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 1.5,
            mt: 3,
          }}
        >
          <Button
            onClick={handleClose}
            variant="outlined"
            sx={{
              px: 2.5,
              py: 1.1,
              borderRadius: "9px",
              borderColor: "#E1E4E9",
              color: "#667085",
              textTransform: "none",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            Cancel
          </Button>

          <Button
            onClick={handleSubmit}
            variant="contained"
            startIcon={<FiPlus size={16} />}
            sx={{
              px: 2.5,
              py: 1.1,
              borderRadius: "9px",
              bgcolor: "#17243D",
              color: "#FFFFFF",
              textTransform: "none",
              fontSize: 12,
              fontWeight: 700,
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#293B5B",
                boxShadow: "none",
              },
            }}
          >
            Add Furniture
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AddFurnitureForm;
