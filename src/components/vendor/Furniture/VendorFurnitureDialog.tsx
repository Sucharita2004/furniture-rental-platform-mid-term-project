
import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField,
  Typography,
  IconButton,
  Divider,
} from "@mui/material";

import {
  FiX,
  FiPackage,
  FiImage,
  FiUploadCloud,
  FiTag,
  FiDollarSign,
  FiSettings,
  FiCheckCircle,
  FiEye,
  FiPlus,
} from "react-icons/fi";

import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import DynamicInput from "../../auth/common/DynamicInput";

import type { Category } from "../../../types/interface/Admin/category.interface";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import type {
  VendorFurnitureFormValues,
  VendorFurniturePayload,
} from "../../../types/interface/vendor/VendorFurniture.interface";

import {
  closeFurnitureDialog,
  createVendorFurnitureThunk,
  getVendorFurnitureThunk,
  updateVendorFurnitureThunk,
} from "../../../store/slice/vendor/vendorFurniture.slice";

import {
  getVendorFurnitureImageUrl,
} from "../../../services/helper/api-functions/vendor/vendorFurniture.function";

const parseBoolean = (value: unknown): boolean => {
  return value === true || value === "true";
};

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    backgroundColor: "#FAFAF8",
    fontSize: 13,
    "& fieldset": {
      borderColor: "#E9E6DE",
    },
    "&:hover fieldset": {
      borderColor: "#C5A65F",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#B18C43",
      borderWidth: 1.5,
    },
  },
  "& .MuiInputLabel-root": {
    fontSize: 13,
  },
  "& .MuiFormHelperText-root": {
    marginLeft: 0,
    fontSize: 11,
  },
};

const sectionTitleSx = {
  fontSize: { xs: 12, sm: 13 },
  fontWeight: 850,
  color: "#17243D",
};

const VendorFurnitureDialog = () => {
  const dispatch = useAppDispatch();

  const {
    isDialogOpen,
    isEditMode,
    selectedFurniture,
    isSubmitting,
    page,
    limit,
    searchTerm,
    availabilityFilter,
  } = useAppSelector((state) => state.vendorFurniture);

  const categories = useAppSelector(
    (state) => state.category.allCategories,
  );

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageName, setImageName] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<VendorFurnitureFormValues>({
    defaultValues: {
      name: "",
      description: "",
      categoryId: "",
      pricePerDay: 0,
      originalPrice: 0,
      stock: 1,
      isAvailable: true,
      isPublished: true,
    },
  });

  const existingImagePreview =
    isEditMode && selectedFurniture?.image
      ? String(
          getVendorFurnitureImageUrl(selectedFurniture.image),
        )
      : null;

  const finalImagePreview = imagePreview || existingImagePreview;

  const finalImageName =
    imageName ||
    (existingImagePreview ? "Current furniture image" : "");

  useEffect(() => {
    if (!isDialogOpen) return;

    if (isEditMode && selectedFurniture) {
      reset({
        name: selectedFurniture.name ?? "",
        description: selectedFurniture.description ?? "",
        categoryId: selectedFurniture.categoryId ?? "",
        pricePerDay: Number(selectedFurniture.pricePerDay),
        originalPrice: Number(selectedFurniture.originalPrice),
        stock: Number(selectedFurniture.stock),
        isAvailable: parseBoolean(selectedFurniture.isAvailable),
        isPublished: parseBoolean(selectedFurniture.isPublished),
      });
    } else {
      reset({
        name: "",
        description: "",
        categoryId: "",
        pricePerDay: 0,
        originalPrice: 0,
        stock: 1,
        isAvailable: true,
        isPublished: true,
      });
    }
  }, [isDialogOpen, isEditMode, selectedFurniture, reset]);

  useEffect(() => {
    return () => {
      if (imagePreview?.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const clearImagePreview = () => {
    setImagePreview(null);
    setImageName("");
  };

  const handleImageChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void,
  ) => {
    const file = event.currentTarget.files?.[0];

    onChange(event);

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      event.currentTarget.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setImagePreview(previewUrl);
    setImageName(file.name);
  };

  const handleClose = () => {
    reset();
    clearImagePreview();
    dispatch(closeFurnitureDialog());
  };

  const onSubmit = async (values: VendorFurnitureFormValues) => {
    const imageFile = values.image?.[0];

    const payload: VendorFurniturePayload = {
      name: values.name,
      description: values.description,
      categoryId: values.categoryId,
      pricePerDay: Number(values.pricePerDay),
      originalPrice: Number(values.originalPrice),
      stock: Number(values.stock),
      isAvailable: parseBoolean(values.isAvailable),
      isPublished: parseBoolean(values.isPublished),
      image: imageFile,
    };

    try {
      if (isEditMode && selectedFurniture) {
        await dispatch(
          updateVendorFurnitureThunk({
            furnitureId: selectedFurniture.$id,
            oldImageId: selectedFurniture.image,
            data: payload,
          }),
        ).unwrap();

        toast.success("Furniture updated successfully.");
      } else {
        await dispatch(
          createVendorFurnitureThunk(payload),
        ).unwrap();

        toast.success("Furniture added successfully.");
      }

      await dispatch(
        getVendorFurnitureThunk({
          page,
          limit,
          searchTerm,
          availabilityFilter,
        }),
      );

      reset();
      clearImagePreview();
      dispatch(closeFurnitureDialog());
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Something went wrong.",
      );
    }
  };

  const imageRegistration = register("image", {
    validate: (files) => {
      if (
        isEditMode &&
        (!files || files.length === 0)
      ) {
        return true;
      }

      return (
        (files && files.length > 0) ||
        "Furniture image is required."
      );
    },
  });

  return (
    <Dialog
      open={isDialogOpen}
      onClose={handleClose}
      fullWidth
      maxWidth="md"
      scroll="paper"
      PaperProps={{
        sx: {
          width: { xs: "calc(100% - 16px)", sm: "100%" },
          maxWidth: { xs: "100%", sm: 650, md: 850 },
          maxHeight: { xs: "calc(100% - 16px)", sm: "90vh" },
          height: "auto",
          m: { xs: 1, sm: 2 },
          borderRadius: { xs: 2.5, sm: 3.5 },
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#FFFFFF",
          boxShadow: "0 25px 80px rgba(13,25,45,0.25)",
        },
      }}
    >
      <DialogTitle
        sx={{
          p: 0,
          flexShrink: 0,
          background:
            "linear-gradient(115deg, #17243D 0%, #263B5E 100%)",
          color: "#FFFFFF",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
            px: { xs: 1.5, sm: 3.5 },
            py: { xs: 1.7, sm: 2.7 },
          }}
        >
          <Box
            display="flex"
            alignItems="center"
            gap={{ xs: 1, sm: 1.8 }}
            minWidth={0}
          >
            <Box
              sx={{
                width: { xs: 38, sm: 46 },
                height: { xs: 38, sm: 46 },
                display: "grid",
                placeItems: "center",
                borderRadius: 2,
                color: "#E5C46B",
                backgroundColor: "rgba(229,196,107,0.14)",
                border: "1px solid rgba(229,196,107,0.22)",
                flexShrink: 0,
              }}
            >
              <FiPackage size={20} />
            </Box>

            <Box minWidth={0}>
              <Typography
                fontSize={{ xs: 8, sm: 10 }}
                fontWeight={800}
                letterSpacing={{ xs: 1, sm: 1.7 }}
                color="#DDBE70"
              >
                FURNIRENT COLLECTION
              </Typography>

              <Typography
                sx={{
                  fontSize: { xs: 15, sm: 21 },
                  fontWeight: 850,
                  mt: 0.4,
                  color: "#FFFFFF",
                  lineHeight: 1.3,
                }}
              >
                {isEditMode ? "Edit Furniture" : "Add New Furniture"}
              </Typography>

              <Typography
                fontSize={{ xs: 9, sm: 11 }}
                color="rgba(255,255,255,0.65)"
                mt={0.3}
              >
                {isEditMode
                  ? "Update your furniture details"
                  : "Add a new item to your rental collection"}
              </Typography>
            </Box>
          </Box>

          <IconButton
            onClick={handleClose}
            sx={{
              color: "#FFFFFF",
              width: { xs: 32, sm: 36 },
              height: { xs: 32, sm: 36 },
              flexShrink: 0,
              backgroundColor: "rgba(255,255,255,0.09)",
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.18)",
              },
            }}
          >
            <FiX size={19} />
          </IconButton>
        </Box>

        <Box
          sx={{
            height: 3,
            background:
              "linear-gradient(90deg, #B18C43, #E5C46B, transparent)",
          }}
        />
      </DialogTitle>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          display: "flex",
          flexDirection: "column",
          flex: "1 1 auto",
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        <DialogContent
          sx={{
            p: { xs: 1.5, sm: 3.5 },
            backgroundColor: "#FBFBF9",
            flex: "1 1 auto",
            minHeight: 0,
            overflowY: "auto",
            overflowX: "hidden",
            overscrollBehavior: "contain",
            "&::-webkit-scrollbar": {
              width: 5,
            },
            "&::-webkit-scrollbar-track": {
              backgroundColor: "#F1F0EC",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#C8C2B4",
              borderRadius: 5,
            },
          }}
        >
          <Box display="flex" flexDirection="column" gap={{ xs: 2, sm: 3 }}>
            {/* Basic Information */}
            <Box>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <Box
                  sx={{
                    width: 30,
                    height: 30,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 1.5,
                    color: "#A47B2E",
                    backgroundColor: "#FBF2DF",
                    flexShrink: 0,
                  }}
                >
                  <FiTag size={15} />
                </Box>

                <Box>
                  <Typography sx={sectionTitleSx}>
                    Basic Information
                  </Typography>
                  <Typography fontSize={11} color="#9298A2">
                    Enter the furniture name and category
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                  },
                  gap: { xs: 1.5, sm: 2 },
                }}
              >
                <Box sx={{ gridColumn: { sm: "1 / -1" }, minWidth: 0 }}>
                  <DynamicInput
                    label="Furniture Name"
                    type="text"
                    placeholder="Enter furniture name"
                    register={register("name", {
                      required: "Furniture name is required.",
                    })}
                    error={!!errors.name}
                    helperText={errors.name?.message}
                  />
                </Box>

                <Box minWidth={0}>
                  <Typography
                    fontSize={12}
                    fontWeight={750}
                    color="#34445E"
                    mb={0.8}
                  >
                    Category
                  </Typography>

                  <Controller
                    name="categoryId"
                    control={control}
                    rules={{
                      required: "Please select a category.",
                    }}
                    render={({ field }) => (
                      <TextField
                        select
                        fullWidth
                        size="small"
                        name={field.name}
                        value={field.value ?? ""}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        inputRef={field.ref}
                        error={!!errors.categoryId}
                        helperText={errors.categoryId?.message}
                        sx={fieldSx}
                      >
                        <MenuItem value="" disabled>
                          Select category
                        </MenuItem>

                        {categories
                          .filter(
                            (category: Category) =>
                              category.isPublished ||
                              (isEditMode &&
                                category.$id ===
                                  selectedFurniture?.categoryId),
                          )
                          .map((category: Category) => (
                            <MenuItem
                              key={category.$id}
                              value={category.$id}
                            >
                              {category.name}
                              {!category.isPublished
                                ? " (Inactive)"
                                : ""}
                            </MenuItem>
                          ))}
                      </TextField>
                    )}
                  />
                </Box>

                <Box minWidth={0}>
                  <Typography
                    fontSize={12}
                    fontWeight={750}
                    color="#34445E"
                    mb={0.8}
                  >
                    Stock Quantity
                  </Typography>

                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    placeholder="Enter stock quantity"
                    {...register("stock", {
                      required: "Stock is required.",
                      min: {
                        value: 0,
                        message: "Stock cannot be negative.",
                      },
                      valueAsNumber: true,
                    })}
                    error={!!errors.stock}
                    helperText={errors.stock?.message}
                    sx={fieldSx}
                  />
                </Box>

                <Box sx={{ gridColumn: { sm: "1 / -1" }, minWidth: 0 }}>
                  <DynamicInput
                    label="Description"
                    type="text"
                    placeholder="Enter furniture description"
                    register={register("description", {
                      required: "Description is required.",
                    })}
                    error={!!errors.description}
                    helperText={errors.description?.message}
                  />
                </Box>
              </Box>
            </Box>

            <Divider sx={{ borderColor: "#EDEAE2" }} />

            {/* Pricing */}
            <Box>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <Box
                  sx={{
                    width: 30,
                    height: 30,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 1.5,
                    color: "#A47B2E",
                    backgroundColor: "#FBF2DF",
                    flexShrink: 0,
                  }}
                >
                  <FiDollarSign size={16} />
                </Box>

                <Box>
                  <Typography sx={sectionTitleSx}>
                    Pricing Details
                  </Typography>
                  <Typography fontSize={11} color="#9298A2">
                    Set rental and original furniture prices
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                  },
                  gap: { xs: 1.5, sm: 2 },
                }}
              >
                <DynamicInput
                  label="Price Per Day (₹)"
                  type="number"
                  placeholder="Enter daily rental price"
                  register={register("pricePerDay", {
                    required: "Price is required.",
                    min: {
                      value: 1,
                      message: "Price must be greater than zero.",
                    },
                    valueAsNumber: true,
                  })}
                  error={!!errors.pricePerDay}
                  helperText={errors.pricePerDay?.message}
                />

                <DynamicInput
                  label="Original Price (₹)"
                  type="number"
                  placeholder="Enter original price"
                  register={register("originalPrice", {
                    required: "Original price is required.",
                    min: {
                      value: 0,
                      message: "Original price cannot be negative.",
                    },
                    valueAsNumber: true,
                  })}
                  error={!!errors.originalPrice}
                  helperText={errors.originalPrice?.message}
                />
              </Box>
            </Box>

            <Divider sx={{ borderColor: "#EDEAE2" }} />

            {/* Image Upload */}
            <Box>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <Box
                  sx={{
                    width: 30,
                    height: 30,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 1.5,
                    color: "#A47B2E",
                    backgroundColor: "#FBF2DF",
                    flexShrink: 0,
                  }}
                >
                  <FiImage size={16} />
                </Box>

                <Box>
                  <Typography sx={sectionTitleSx}>
                    Furniture Image
                  </Typography>
                  <Typography fontSize={11} color="#9298A2">
                    Upload a clear image of your furniture
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  position: "relative",
                  p: { xs: 1.5, sm: 2.5 },
                  borderRadius: 2.5,
                  border: "1.5px dashed #D8C79F",
                  backgroundColor: "#FFFEFB",
                  textAlign: "center",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    borderColor: "#B18C43",
                    backgroundColor: "#FCF8EE",
                  },
                }}
              >
                <input
                  id="vendor-furniture-image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  {...imageRegistration}
                  onChange={(event) =>
                    handleImageChange(
                      event,
                      imageRegistration.onChange,
                    )
                  }
                  style={{
                    position: "absolute",
                    width: 1,
                    height: 1,
                    padding: 0,
                    margin: -1,
                    overflow: "hidden",
                    clip: "rect(0, 0, 0, 0)",
                    whiteSpace: "nowrap",
                    border: 0,
                  }}
                />

                <Box
                  component="label"
                  htmlFor="vendor-furniture-image"
                  sx={{
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    width: "100%",
                  }}
                >
                  {finalImagePreview ? (
                    <>
                      <Box
                        component="img"
                        src={finalImagePreview}
                        alt="Furniture preview"
                        sx={{
                          width: "100%",
                          maxWidth: { xs: 240, sm: 300 },
                          height: { xs: 140, sm: 180 },
                          objectFit: "contain",
                          borderRadius: 2,
                          backgroundColor: "#F5F3EE",
                          border: "1px solid #EAE5D9",
                          p: 1,
                        }}
                      />

                      <Typography
                        fontSize={12}
                        fontWeight={800}
                        color="#17243D"
                        mt={1.5}
                        sx={{
                          maxWidth: "100%",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {finalImageName}
                      </Typography>

                      <Typography
                        fontSize={11}
                        color="#A47B2E"
                        mt={0.5}
                        fontWeight={750}
                      >
                        Click to change furniture image
                      </Typography>
                    </>
                  ) : (
                    <>
                      <Box
                        sx={{
                          width: 42,
                          height: 42,
                          display: "grid",
                          placeItems: "center",
                          borderRadius: 2,
                          color: "#A47B2E",
                          backgroundColor: "#FBF2DF",
                          mb: 1,
                        }}
                      >
                        <FiUploadCloud size={21} />
                      </Box>

                      <Typography
                        fontSize={12}
                        fontWeight={800}
                        color="#17243D"
                      >
                        Click to upload furniture image
                      </Typography>

                      <Typography
                        fontSize={10}
                        color="#9298A2"
                        mt={0.5}
                      >
                        Supported image formats: JPG, PNG, WEBP
                      </Typography>
                    </>
                  )}
                </Box>
              </Box>

              {isEditMode && (
                <Typography
                  fontSize={11}
                  color="#9298A2"
                  mt={1}
                >
                  Leave empty to keep the existing image.
                </Typography>
              )}

              {errors.image && (
                <Typography color="error" fontSize={11} mt={0.8}>
                  {errors.image.message}
                </Typography>
              )}
            </Box>

            <Divider sx={{ borderColor: "#EDEAE2" }} />

            {/* Listing Settings */}
            <Box>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <Box
                  sx={{
                    width: 30,
                    height: 30,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 1.5,
                    color: "#A47B2E",
                    backgroundColor: "#FBF2DF",
                    flexShrink: 0,
                  }}
                >
                  <FiSettings size={16} />
                </Box>

                <Box>
                  <Typography sx={sectionTitleSx}>
                    Listing Settings
                  </Typography>
                  <Typography fontSize={11} color="#9298A2">
                    Manage availability and publication status
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                  },
                  gap: 2,
                }}
              >
                <Box
                  sx={{
                    p: { xs: 1.5, sm: 2 },
                    borderRadius: 2.5,
                    border: "1px solid #EAE7DE",
                    backgroundColor: "#FFFFFF",
                  }}
                >
                  <Box display="flex" alignItems="center" gap={1} mb={1.2}>
                    <FiCheckCircle color="#A47B2E" size={15} />
                    <Typography
                      fontSize={12}
                      fontWeight={800}
                      color="#34445E"
                    >
                      Availability
                    </Typography>
                  </Box>

                  <Controller
                    name="isAvailable"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        select
                        fullWidth
                        size="small"
                        value={String(field.value ?? true)}
                        onChange={(event) =>
                          field.onChange(event.target.value === "true")
                        }
                        onBlur={field.onBlur}
                        sx={fieldSx}
                      >
                        <MenuItem value="true">Available</MenuItem>
                        <MenuItem value="false">Unavailable</MenuItem>
                      </TextField>
                    )}
                  />
                </Box>

                <Box
                  sx={{
                    p: { xs: 1.5, sm: 2 },
                    borderRadius: 2.5,
                    border: "1px solid #EAE7DE",
                    backgroundColor: "#FFFFFF",
                  }}
                >
                  <Box display="flex" alignItems="center" gap={1} mb={1.2}>
                    <FiEye color="#A47B2E" size={15} />
                    <Typography
                      fontSize={12}
                      fontWeight={800}
                      color="#34445E"
                    >
                      Publish Status
                    </Typography>
                  </Box>

                  <Controller
                    name="isPublished"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        select
                        fullWidth
                        size="small"
                        value={String(field.value ?? true)}
                        onChange={(event) =>
                          field.onChange(event.target.value === "true")
                        }
                        onBlur={field.onBlur}
                        sx={fieldSx}
                      >
                        <MenuItem value="true">Published</MenuItem>
                        <MenuItem value="false">Unpublished</MenuItem>
                      </TextField>
                    )}
                  />
                </Box>
              </Box>
            </Box>
          </Box>
        </DialogContent>

        <DialogActions
          sx={{
            px: { xs: 1.5, sm: 3.5 },
            py: { xs: 1.3, sm: 2 },
            gap: { xs: 1, sm: 1.2 },
            flexShrink: 0,
            borderTop: "1px solid #EEECE5",
            backgroundColor: "#FFFFFF",
            "& > button": {
              flex: { xs: 1, sm: "initial" },
              minWidth: 0,
            },
          }}
        >
          <Button
            onClick={handleClose}
            variant="outlined"
            sx={{
              px: { xs: 1.5, sm: 2.5 },
              py: 1.1,
              borderRadius: 2,
              color: "#596579",
              borderColor: "#DCDDDC",
              textTransform: "none",
              fontSize: { xs: 11, sm: 12 },
              fontWeight: 750,
              "&:hover": {
                borderColor: "#A8ADB5",
                backgroundColor: "#F7F7F5",
              },
            }}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            startIcon={isEditMode ? <FiCheckCircle /> : <FiPlus />}
            sx={{
              px: { xs: 1.5, sm: 2.5 },
              py: 1.1,
              borderRadius: 2,
              color: "#17243D",
              backgroundColor: "#DDBE70",
              textTransform: "none",
              fontSize: { xs: 11, sm: 12 },
              fontWeight: 850,
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#EACD83",
                boxShadow: "0 5px 14px rgba(177,140,67,0.2)",
              },
              "&.Mui-disabled": {
                color: "#8A8068",
                backgroundColor: "#E9DFC5",
              },
            }}
          >
            {isSubmitting
              ? "Saving..."
              : isEditMode
                ? "Update Furniture"
                : "Add Furniture"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default VendorFurnitureDialog;
