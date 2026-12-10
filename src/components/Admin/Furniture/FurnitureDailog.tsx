import { useEffect } from "react";
import { useForm } from "react-hook-form";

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
} from "@mui/material";

import { FiImage, FiX } from "react-icons/fi";
import { toast } from "sonner";
import DynamicInput from "../../auth/common/DynamicInput";
import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import {
  closeFurnitureDialog,
  createAdminFurnitureThunk,
  updateAdminFurnitureThunk,
  getAdminFurnitureThunk,
  setFurnitureImageUrl,
} from "../../../store/slice/admin/adminFurniture.slice";

import type { FurnitureFormValues } from "../../../types/interface/Admin/AdminFurniture.interface";
import { getAllAdminCategoriesThunk } from "../../../store/slice/admin/category.slice";
import { getFurnitureImageUrl } from "../../../services/helper/api-functions/admin/adminFurniture.function";

const FurnitureDialog = () => {
  const dispatch = useAppDispatch();

  const { dialog, pagination } = useAppSelector(
    (state) => state.adminFurniture,
  );

  const categories = useAppSelector((state) => state.category.allCategories);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FurnitureFormValues>({
    defaultValues: {
      name: "",
      description: "",
      categoryId: "",
      pricePerDay: 0,
      originalPrice: 0,
      stock: 0,
      isAvailable: true,
      isPublished: true,
    },
  });

  const selectedImage = watch("image");

  useEffect(() => {
    if (!dialog.furnitureDialog) return;

    dispatch(getAllAdminCategoriesThunk());

    if (dialog.isEdit && dialog.selectedFurniture) {
      const item = dialog.selectedFurniture;

      reset({
        name: item.name,
        description: item.description,
        categoryId: item.categoryId,
        pricePerDay: item.pricePerDay,
        originalPrice: item.originalPrice,
        stock: item.stock,
        isAvailable: item.isAvailable,
        isPublished: item.isPublished,
      });

      if (item.image) {
        dispatch(
          setFurnitureImageUrl(getFurnitureImageUrl(item.image).toString()),
        );
      } else {
        dispatch(setFurnitureImageUrl(null));
      }
    } else {
      reset({
        name: "",
        description: "",
        categoryId: "",
        pricePerDay: 0,
        originalPrice: 0,
        stock: 0,
        isAvailable: true,
        isPublished: true,
      });

      dispatch(setFurnitureImageUrl(null));
    }
  }, [
    dialog.furnitureDialog,
    dialog.isEdit,
    dialog.selectedFurniture,
    dispatch,
    reset,
  ]);

  const handleClose = () => {
    dispatch(closeFurnitureDialog());
    reset();
  };

  const onSubmit = async (formData: FurnitureFormValues) => {
    try {
      if (dialog.isEdit && dialog.selectedFurniture) {
        await dispatch(
          updateAdminFurnitureThunk({
            rowId: dialog.selectedFurniture.$id,
            payload: {
              ...formData,
              oldImageId: dialog.selectedFurniture.image,
            },
          }),
        ).unwrap();

        toast.success("Furniture updated successfully!");
      } else {
        await dispatch(createAdminFurnitureThunk(formData)).unwrap();

        toast.success("Furniture added successfully!");
      }

      dispatch(
        getAdminFurnitureThunk({
          page: pagination.page,
          limit: pagination.limit,
        }),
      );

      reset();
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <Dialog
      open={dialog.furnitureDialog}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: "16px",
          overflow: "hidden",
        },
      }}
    >
      <DialogTitle
        sx={{
          bgcolor: "#17243D",
          color: "#FFFFFF",
          fontWeight: 800,
          fontSize: 18,
          py: 2,
        }}
      >
        {dialog.isEdit ? "Edit Furniture" : "Add Furniture"}
      </DialogTitle>

      <DialogContent sx={{ pt: "22px !important" }}>
        <Box
          component="form"
          id="furniture-form"
          onSubmit={handleSubmit(onSubmit)}
          display="flex"
          flexDirection="column"
          gap={2}
        >
          <DynamicInput
            label="Furniture Name"
            type="text"
            placeholder="Enter furniture name"
            register={register("name", {
              required: "Furniture name is required",
            })}
            error={!!errors.name}
            helperText={errors.name?.message}
            textColor="#000000"
          />

          <DynamicInput
            label="Description"
            type="text"
            placeholder="Enter furniture description"
            register={register("description", {
              required: "Description is required",
            })}
            error={!!errors.description}
            helperText={errors.description?.message}
            textColor="#000000"
          />

          <Box>
            <Typography fontSize={12} fontWeight={700} mb={0.7}>
              Category
            </Typography>

            <TextField
              select
              fullWidth
              size="small"
              {...register("categoryId", {
                required: "Please select a category",
              })}
              value={watch("categoryId") || ""}
              onChange={(event) =>
                setValue("categoryId", event.target.value, {
                  shouldValidate: true,
                  shouldDirty: true,
                })
              }
              error={!!errors.categoryId}
              helperText={errors.categoryId?.message}
            >
              <MenuItem value="" disabled>
                Select a category
              </MenuItem>

              {(categories ?? [])
                .filter((category) => category.isPublished === true)
                .map((category) => (
                  <MenuItem key={category.$id} value={category.$id}>
                    {category.name}
                  </MenuItem>
                ))}
            </TextField>
          </Box>

          <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2}>
            <DynamicInput
              label="Rental Price Per Day"
              type="number"
              placeholder="Enter daily price"
              register={register("pricePerDay", {
                valueAsNumber: true,
                required: "Rental price is required",
                min: {
                  value: 1,
                  message: "Price must be greater than 0",
                },
              })}
              error={!!errors.pricePerDay}
              helperText={errors.pricePerDay?.message}
              textColor="#000000"
            />

            <DynamicInput
              label="Original Price"
              type="number"
              placeholder="Enter original price"
              register={register("originalPrice", {
                valueAsNumber: true,
                required: "Original price is required",
              })}
              error={!!errors.originalPrice}
              helperText={errors.originalPrice?.message}
              textColor="#000000"
            />
          </Box>

          <DynamicInput
            label="Stock"
            type="number"
            placeholder="Enter stock quantity"
            register={register("stock", {
              valueAsNumber: true,
              required: "Stock is required",
              min: {
                value: 0,
                message: "Stock cannot be negative",
              },
            })}
            error={!!errors.stock}
            helperText={errors.stock?.message}
            textColor="#000000"
          />

          {/* Furniture Image */}
          <Box>
            <Typography fontSize={12} fontWeight={700} mb={1}>
              Furniture Image
            </Typography>

            <Button
              component="label"
              variant="outlined"
              startIcon={<FiImage />}
              sx={{
                borderColor: "#DDBE70",
                color: "#17243D",
                textTransform: "none",
              }}
            >
              Upload Image
              <input
                hidden
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(event) => {
                  const file = event.target.files?.[0];

                  if (!file) return;

                  setValue("image", file, {
                    shouldValidate: true,
                  });

                  dispatch(setFurnitureImageUrl(URL.createObjectURL(file)));

                  event.target.value = "";
                }}
              />
            </Button>

            {/* Image Preview */}
            {dialog.imageUrl && (
              <Box mt={2} position="relative" width={120} height={100}>
                <Box
                  component="img"
                  src={dialog.imageUrl}
                  alt="Furniture preview"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: 2,
                  }}
                />

                <IconButton
                  size="small"
                  onClick={() => {
                    setValue("image", undefined);
                    dispatch(setFurnitureImageUrl(null));
                  }}
                  sx={{
                    position: "absolute",
                    top: 4,
                    right: 4,
                    bgcolor: "#FFFFFF",
                    color: "#D65B5B",
                  }}
                >
                  <FiX size={15} />
                </IconButton>
              </Box>
            )}

            {dialog.isEdit && !dialog.imageUrl && (
              <Typography fontSize={11} color="#8490A3" mt={1}>
                Current image will be kept if you do not upload another image.
              </Typography>
            )}

            {!dialog.isEdit && !selectedImage && (
              <Typography fontSize={11} color="#D65B5B" mt={1}>
                Please upload a furniture image.
              </Typography>
            )}
          </Box>

          <Box display="flex" gap={2}>
            <TextField
              select
              fullWidth
              size="small"
              label="Availability"
              value={watch("isAvailable") ? "true" : "false"}
              onChange={(event) =>
                setValue("isAvailable", event.target.value === "true")
              }
            >
              <MenuItem value="true">Available</MenuItem>
              <MenuItem value="false">Unavailable</MenuItem>
            </TextField>

            <TextField
              select
              fullWidth
              size="small"
              label="Publication"
              value={watch("isPublished") ? "true" : "false"}
              onChange={(event) =>
                setValue("isPublished", event.target.value === "true")
              }
            >
              <MenuItem value="true">Published</MenuItem>
              <MenuItem value="false">Unpublished</MenuItem>
            </TextField>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button
          onClick={handleClose}
          sx={{
            color: "#64748B",
            textTransform: "none",
          }}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          form="furniture-form"
          disabled={dialog.isLoading}
          sx={{
            bgcolor: "#17243D",
            color: "#FFFFFF",
            px: 3,
            textTransform: "none",
            "&:hover": {
              bgcolor: "#DDBE70",
              color: "#17243D",
            },
          }}
        >
          {dialog.isLoading
            ? "Saving..."
            : dialog.isEdit
              ? "Update Furniture"
              : "Add Furniture"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FurnitureDialog;
