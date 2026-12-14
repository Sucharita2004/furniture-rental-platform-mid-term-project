
import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { FiCheck, FiX } from "react-icons/fi";
import { useForm } from "react-hook-form";

import type { CreateOrderPayload } from "../../../types/interface/User/Order.interface";

interface CreateOrderRowProps {
  isSubmitting: boolean;
  onSave: (payload: CreateOrderPayload) => void;
  onCancel: () => void;
}

interface CreateOrderFormValues {
  userId: string;
  userName: string;
  deliveryAddress: string;
  furnitureId: string;
  furnitureName: string;
  furnitureImage: string;
  quantity: number;
  pricePerDay: number;
  rentalStartDate: string;
  rentalEndDate: string;
  paymentMethod: string;
}

const today = new Date().toISOString().slice(0, 10);

const CreateOrderRow = ({
  isSubmitting,
  onSave,
  onCancel,
}: CreateOrderRowProps) => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CreateOrderFormValues>({
    defaultValues: {
      userId: "",
      userName: "",
      deliveryAddress: "",
      furnitureId: "",
      furnitureName: "",
      furnitureImage: "",
      quantity: 1,
      pricePerDay: 1,
      rentalStartDate: today,
      rentalEndDate: today,
      paymentMethod: "Cash on Delivery",
    },
  });

  const startDate = watch("rentalStartDate");
  const endDate = watch("rentalEndDate");
  const quantity = Number(watch("quantity") || 0);
  const pricePerDay = Number(watch("pricePerDay") || 0);

  const start = startDate ? new Date(`${startDate}T00:00:00`) : null;
  const end = endDate ? new Date(`${endDate}T00:00:00`) : null;

  const validDates =
    !!start && !!end && !Number.isNaN(start.getTime()) &&
    !Number.isNaN(end.getTime()) && end >= start;

  const totalDays = validDates
    ? Math.floor((end!.getTime() - start!.getTime()) / 86400000) + 1
    : 0;

  const totalAmount = totalDays * quantity * pricePerDay;

  const inputSx = {
    flex: 1,
    minWidth: { xs: "100%", sm: "180px" },
    "& .MuiOutlinedInput-root": {
      borderRadius: "9px",
      bgcolor: "#FFFFFF",
      fontSize: "0.82rem",
    },
    "& .MuiInputLabel-root": {
      fontSize: "0.82rem",
    },
    "& .MuiFormHelperText-root": {
      mx: 0,
    },
  };

  const submitHandler = (values: CreateOrderFormValues) => {
    if (!validDates || totalAmount <= 0) return;

    const payload: CreateOrderPayload = {
      userId: values.userId.trim(),
      userName: values.userName.trim(),
      deliveryAddress: values.deliveryAddress.trim(),
      totalAmount,
      paymentMethod: values.paymentMethod,
      items: [
        {
          furnitureId: values.furnitureId.trim(),
          furnitureName: values.furnitureName.trim(),
          furnitureImage: values.furnitureImage.trim() || undefined,
          quantity: Number(values.quantity),
          pricePerDay: Number(values.pricePerDay),
          rentalStartDate: values.rentalStartDate,
          rentalEndDate: values.rentalEndDate,
        },
      ],
    };

    onSave(payload);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(submitHandler)}
      sx={{
        p: { xs: 1.75, sm: 2.5 },
        bgcolor: "#FFFCF5",
        border: "1px solid #F3E2BC",
        borderRadius: "14px",
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "stretch", sm: "center" }}
        justifyContent="space-between"
        gap={1.5}
        mb={2}
      >
        <Box>
          <Typography fontSize="0.9rem" fontWeight={800} color="#17243D">
            Create New Order
          </Typography>
          <Typography fontSize="0.74rem" color="#64748B" mt={0.3}>
            Enter customer and furniture rental details.
          </Typography>
        </Box>

        <Stack direction="row" spacing={1}>
          <Button
            type="button"
            size="small"
            startIcon={<FiX size={14} />}
            onClick={onCancel}
            disabled={isSubmitting}
            sx={{ textTransform: "none", color: "#64748B" }}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            size="small"
            startIcon={<FiCheck size={14} />}
            disabled={isSubmitting || !validDates || totalAmount <= 0}
            sx={{
              textTransform: "none",
              fontWeight: 700,
              bgcolor: "#17243D",
              color: "#FFFFFF",
              borderRadius: "8px",
              px: 1.75,
              "&:hover": { bgcolor: "#B47B2B" },
              "&.Mui-disabled": {
                bgcolor: "#CBD5E1",
                color: "#FFFFFF",
              },
            }}
          >
            {isSubmitting ? "Saving..." : "Save Order"}
          </Button>
        </Stack>
      </Stack>

      <Stack spacing={1.5}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          flexWrap="wrap"
          gap={1.25}
        >
          <TextField
            label="Customer ID"
            size="small"
            {...register("userId", { required: "Customer ID is required" })}
            error={!!errors.userId}
            helperText={errors.userId?.message}
            sx={inputSx}
          />

          <TextField
            label="Customer Name"
            size="small"
            {...register("userName", { required: "Customer name is required" })}
            error={!!errors.userName}
            helperText={errors.userName?.message}
            sx={inputSx}
          />

          <TextField
            label="Furniture ID"
            size="small"
            {...register("furnitureId", {
              required: "Furniture ID is required",
            })}
            error={!!errors.furnitureId}
            helperText={errors.furnitureId?.message}
            sx={inputSx}
          />

          <TextField
            label="Furniture Name"
            size="small"
            {...register("furnitureName", {
              required: "Furniture name is required",
            })}
            error={!!errors.furnitureName}
            helperText={errors.furnitureName?.message}
            sx={inputSx}
          />
        </Stack>

        <TextField
          label="Delivery Address"
          size="small"
          multiline
          minRows={2}
          {...register("deliveryAddress", {
            required: "Delivery address is required",
          })}
          error={!!errors.deliveryAddress}
          helperText={errors.deliveryAddress?.message}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "9px",
              bgcolor: "#FFFFFF",
              fontSize: "0.82rem",
            },
          }}
        />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          flexWrap="wrap"
          gap={1.25}
        >
          <TextField
            label="Furniture Image URL (Optional)"
            size="small"
            {...register("furnitureImage")}
            sx={inputSx}
          />

          <TextField
            label="Quantity"
            type="number"
            size="small"
            {...register("quantity", {
              valueAsNumber: true,
              required: "Quantity is required",
              min: { value: 1, message: "Minimum quantity is 1" },
            })}
            error={!!errors.quantity}
            helperText={errors.quantity?.message}
            sx={inputSx}
          />

          <TextField
            label="Price / Day (₹)"
            type="number"
            size="small"
            {...register("pricePerDay", {
              valueAsNumber: true,
              required: "Price is required",
              min: { value: 1, message: "Price must be greater than 0" },
            })}
            error={!!errors.pricePerDay}
            helperText={errors.pricePerDay?.message}
            sx={inputSx}
          />

          <TextField
            label="Start Date"
            type="date"
            size="small"
            slotProps={{ inputLabel: { shrink: true } }}
            {...register("rentalStartDate", {
              required: "Start date is required",
            })}
            sx={inputSx}
          />

          <TextField
            label="End Date"
            type="date"
            size="small"
            slotProps={{ inputLabel: { shrink: true } }}
            {...register("rentalEndDate", {
              required: "End date is required",
              validate: (value) =>
                value >= startDate || "End date cannot be before start date",
            })}
            error={!!errors.rentalEndDate || (!!endDate && !validDates)}
            helperText={
              errors.rentalEndDate?.message ||
              (!!endDate && !validDates ? "Invalid rental dates" : "")
            }
            sx={inputSx}
          />

          <TextField
            select
            label="Payment Method"
            size="small"
            {...register("paymentMethod")}
            sx={inputSx}
          >
            <MenuItem value="Cash on Delivery">Cash on Delivery</MenuItem>
            <MenuItem value="Online">Online</MenuItem>
            <MenuItem value="Razorpay">Razorpay</MenuItem>
          </TextField>
        </Stack>

        <Stack
          direction="row"
          justifyContent="flex-end"
          alignItems="center"
          flexWrap="wrap"
          gap={1}
          sx={{
            p: 1.5,
            bgcolor: "#FFF7E8",
            border: "1px solid #F3E2BC",
            borderRadius: "9px",
          }}
        >
          <Typography fontSize="0.75rem" color="#8A5A19">
            Rental days: {totalDays}
          </Typography>
          <Typography color="#CBD5E1">|</Typography>
          <Typography fontSize="0.85rem" fontWeight={800} color="#17243D">
            Total:{" "}
            {new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0,
            }).format(totalAmount || 0)}
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
};

export default CreateOrderRow;
