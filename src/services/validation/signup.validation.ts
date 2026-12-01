import * as yup from "yup";

export const signupSchema = yup
  .object({
    name: yup
      .string()
      .required("Name is required")
      .min(3, "Name must be at least 3 characters"),

    email: yup
      .string()
      .required("Email is required")
      .email("Enter a valid email address"),

    phone: yup
      .string()
      .required("Phone number is required")
      .matches(/^[0-9]{10}$/, "Enter a valid 10-digit phone number"),

    password: yup
      .string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters"),

    confirmPassword: yup
      .string()
      .required("Confirm password is required")
      .oneOf([yup.ref("password")], "Passwords do not match"),
  })
  .required();