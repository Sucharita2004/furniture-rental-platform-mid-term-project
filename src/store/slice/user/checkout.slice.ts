import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CheckoutFormData, CheckoutState, RentalDate } from "../../../types/interface/User/Checkout.interface";


const initialState: CheckoutState = {
  formData: {
    fullName: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    notes: "",
  },
  rentalDates: {},
  orderPlaced: false,
  orderId: "",
};

const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    setCheckoutField: (
      state,
      action: PayloadAction<{
        field: keyof CheckoutFormData;
        value: string;
      }>
    ) => {
      state.formData[action.payload.field] = action.payload.value;
    },

    setCheckoutFormData: (
      state,
      action: PayloadAction<Partial<CheckoutFormData>>
    ) => {
      state.formData = {
        ...state.formData,
        ...action.payload,
      };
    },

    setRentalDate: (
      state,
      action: PayloadAction<{
        furnitureId: string;
        field: keyof RentalDate;
        value: string;
      }>
    ) => {
      const { furnitureId, field, value } = action.payload;

      if (!state.rentalDates[furnitureId]) {
        state.rentalDates[furnitureId] = {
          startDate: "",
          endDate: "",
        };
      }

      state.rentalDates[furnitureId][field] = value;
    },

    initializeRentalDates: (
      state,
      action: PayloadAction<string[]>
    ) => {
      action.payload.forEach((furnitureId) => {
        if (!state.rentalDates[furnitureId]) {
          state.rentalDates[furnitureId] = {
            startDate: "",
            endDate: "",
          };
        }
      });
    },

    setOrderSuccess: (state, action: PayloadAction<string>) => {
      state.orderPlaced = true;
      state.orderId = action.payload;
    },

    resetCheckout: () => initialState,
  },
});

export const {
  setCheckoutField,
  setCheckoutFormData,
  setRentalDate,
  initializeRentalDates,
  setOrderSuccess,
  resetCheckout,
} = checkoutSlice.actions;

export default checkoutSlice.reducer;