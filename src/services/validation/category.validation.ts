
import * as yup from "yup";

export const categorySchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Category name is required")
    .max(80, "Category name cannot exceed 80 characters"),

  description: yup
    .string()
    .trim()
    .required("Description is required")
    .max(500, "Description cannot exceed 500 characters"),

  image: yup
    .mixed<File>()
    .optional()
    .nullable(),
});

export type CategoryPayloadType = yup.InferType<typeof categorySchema>;
