
import { useEffect } from "react";

import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  FormHelperText,
  IconButton,
  Typography,
} from "@mui/material";

import { FiImage, FiUploadCloud, FiX } from "react-icons/fi";

import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  categorySchema,
  type CategoryPayloadType,
} from "../../../services/validation/category.validation";

import {
  CreateCategoryThunk,
  getAdminCategoriesThunk,
  handleCloseCategoryDialog,
  setImageUrl,
  UpdateCategoryThunk,
} from "../../../store/slice/admin/category.slice";

import { getCategoryImageUrl } from "../../../services/helper/api-functions/admin/category.function";

import DynamicInput from "../../auth/common/DynamicInput";

const CategoryDailog = () => {
  const dispatch = useAppDispatch();

  const { dialog, pagination } = useAppSelector((state) => state.category);

  const {
    register,
    reset,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryPayloadType>({
    resolver: yupResolver(categorySchema),
    defaultValues: {
      name: "",
      description: "",
      image: undefined,
    },
  });

  useEffect(() => {
    if (dialog.categoryDialog) {
      if (dialog.isEdit && dialog.selectedCategory) {
        reset({
          name: dialog.selectedCategory.name,
          description: dialog.selectedCategory.description,
          image: undefined,
        });
      } else {
        reset({
          name: "",
          description: "",
          image: undefined,
        });
      }
    }
  }, [dialog.categoryDialog, dialog.isEdit, dialog.selectedCategory, reset]);

  const handleClose = () => {
    dispatch(handleCloseCategoryDialog());
    reset({
      name: "",
      description: "",
      image: undefined,
    });
  };

  const handleRemoveImage = () => {
    dispatch(setImageUrl(null));

    setValue("image", undefined, {
      shouldValidate: true,
    });
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setValue("image", file, {
      shouldValidate: true,
    });

    dispatch(setImageUrl(URL.createObjectURL(file)));

    event.target.value = "";
  };

  const onSubmit = async (data: CategoryPayloadType) => {
    try {
      const payload = {
        ...data,
        image: data.image ?? undefined,
      };

      if (!dialog.isEdit && !payload.image) {
        toast.error("Please select a category image.");
        return;
      }

      if (dialog.isEdit && !dialog.selectedCategory) {
        toast.error("Category information not found.");
        return;
      }

      if (dialog.isEdit && dialog.selectedCategory) {
        await dispatch(
          UpdateCategoryThunk({
            id: dialog.selectedCategory.$id,
            oldImageId: dialog.selectedCategory.imageId,
            payload,
          }),
        ).unwrap();

        toast.success("Category updated successfully.");
      } else {
        await dispatch(CreateCategoryThunk(payload)).unwrap();

        toast.success("Category created successfully.");
      }

      dispatch(
        getAdminCategoriesThunk({
          page: pagination.page,
          limit: pagination.limit,
        }),
      );

      reset({
        name: "",
        description: "",
        image: undefined,
      });
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Something went wrong. Please try again.",
      );
    }
  };

  const existingImage =
    dialog.isEdit && dialog.selectedCategory
      ? getCategoryImageUrl(dialog.selectedCategory.imageId)
      : null;

  const previewImage = dialog.imageUrl || existingImage;

  return (
    <Dialog
      open={dialog.categoryDialog}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: { xs: "12px", sm: "18px" },
          overflow: "hidden",
          width: { xs: "calc(100% - 20px)", sm: "100%" },
          maxHeight: { xs: "calc(100% - 20px)", sm: "calc(100% - 64px)" },
          m: { xs: 1.25, sm: 2 },
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          backgroundColor: "#17243D",
          color: "#FFFFFF",
          px: { xs: 2, sm: 3 },
          py: { xs: 1.8, sm: 2.5 },
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            sx={{
              fontSize: { xs: 16, sm: 19 },
              fontWeight: 700,
            }}
          >
            {dialog.isEdit ? "Update Category" : "Create Category"}
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 10, sm: 12 },
              color: "#B8C2D2",
              mt: 0.5,
              lineHeight: 1.5,
            }}
          >
            {dialog.isEdit
              ? "Edit your existing category details."
              : "Add a new furniture category to your store."}
          </Typography>
        </Box>

        <IconButton
          onClick={handleClose}
          sx={{ color: "#FFFFFF", flexShrink: 0 }}
        >
          <FiX size={20} />
        </IconButton>
      </Box>

      {/* Form */}
      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          flex: 1,
          overflow: "hidden",
        }}
      >
        <DialogContent
          sx={{
            px: { xs: 2, sm: 3 },
            py: { xs: 2, sm: 3 },
            flex: "1 1 auto",
            minHeight: 0,
            overflowY: "auto",
            overflowX: "hidden",
          }}
        >
          {/* Category Name */}
          <DynamicInput
            label="Category Name"
            type="text"
            placeholder="Enter category name"
            register={register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
            textColor="#000000"
          />

          {/* Description */}
          <DynamicInput
            label="Description"
            type="text"
            placeholder="Enter category description"
            register={register("description")}
            error={!!errors.description}
            helperText={errors.description?.message}
            textColor="#000000"
          />

          {/* Category Image */}
          <Typography
            fontSize={12}
            fontWeight={700}
            color="#17243D"
            mb={1}
            mt={1}
          >
            Category Image
          </Typography>

          <Box
            sx={{
              border: "1px dashed #C9CFD9",
              borderRadius: "13px",
              minHeight: { xs: 170, sm: 190 },
              p: { xs: 1.5, sm: 2 },
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1.5,
              backgroundColor: "#FAFBFC",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {/* Image Preview */}
            {previewImage ? (
              <Box
                sx={{
                  position: "relative",
                  width: { xs: 145, sm: 165 },
                  height: { xs: 120, sm: 140 },
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Box
                  component="img"
                  src={previewImage}
                  alt="Category preview"
                  sx={{
                    width: { xs: 125, sm: 145 },
                    height: { xs: 100, sm: 120 },
                    objectFit: "cover",
                    borderRadius: "10px",
                    border: "1px solid #E2E6ED",
                  }}
                />

                <IconButton
                  type="button"
                  size="small"
                  onClick={handleRemoveImage}
                  sx={{
                    position: "absolute",
                    top: 3,
                    right: 3,
                    width: 27,
                    height: 27,
                    backgroundColor: "#FFFFFF",
                    color: "#D35454",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                    zIndex: 2,
                    "&:hover": {
                      backgroundColor: "#FFF0F0",
                    },
                  }}
                >
                  <FiX size={15} />
                </IconButton>
              </Box>
            ) : (
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: "13px",
                  backgroundColor: "#F1EBD9",
                  color: "#A8873D",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <FiImage size={23} />
              </Box>
            )}

            <Typography
              fontSize={12}
              color="#8993A5"
              textAlign="center"
              sx={{ lineHeight: 1.5 }}
            >
              {previewImage
                ? "Choose another image to replace this one"
                : "Upload a category image"}
            </Typography>

            <Button
              component="label"
              variant="outlined"
              startIcon={<FiUploadCloud />}
              sx={{
                mt: 0.5,
                px: 2.5,
                py: 1,
                minHeight: 40,
                borderRadius: "9px",
                textTransform: "none",
                fontSize: 12,
                fontWeight: 600,
                color: "#17243D",
                borderColor: "#C9CFD9",
                backgroundColor: "#FFFFFF",
                flexShrink: 0,
                whiteSpace: "nowrap",
                position: "relative",
                zIndex: 2,
                "&:hover": {
                  borderColor: "#DDBE70",
                  backgroundColor: "#FBF8EF",
                },
              }}
            >
              Choose Image

              <input
                type="file"
                hidden
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageChange}
              />
            </Button>
          </Box>

          {errors.image && (
            <FormHelperText error>{errors.image.message}</FormHelperText>
          )}

          {dialog.isError && (
            <Typography color="error" fontSize={12} mt={2}>
              {dialog.isError}
            </Typography>
          )}
        </DialogContent>

        {/* Actions */}
        <DialogActions
          sx={{
            px: { xs: 2, sm: 3 },
            py: { xs: 1.5, sm: 2.5 },
            gap: 1,
            flexShrink: 0,
            backgroundColor: "#FFFFFF",
            borderTop: "1px solid #EEF0F3",
            flexDirection: { xs: "column-reverse", sm: "row" },
            "& > button": {
              width: { xs: "100%", sm: "auto" },
              m: 0,
            },
          }}
        >
          <Button
            onClick={handleClose}
            variant="outlined"
            sx={{
              borderRadius: "9px",
              px: 2.5,
              py: 1,
              textTransform: "none",
              color: "#17243D",
              borderColor: "#D5D9E0",
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            type="submit"
            disabled={dialog.isLoading}
            sx={{
              borderRadius: "9px",
              px: 2.5,
              py: 1,
              minWidth: { xs: "100%", sm: 145 },
              textTransform: "none",
              fontWeight: 600,
              backgroundColor: "#17243D",
              color: "#FFFFFF",
              "&:hover": {
                backgroundColor: "#253958",
              },
            }}
          >
            {dialog.isLoading ? (
              <CircularProgress size={19} color="inherit" />
            ) : dialog.isEdit ? (
              "Update Category"
            ) : (
              "Create Category"
            )}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default CategoryDailog;
