
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AddToCartPayload, CartState, RemoveFromCartPayload, UpdateCartQuantityPayload } from "../../types/interface/User/Cart.interface";


const initialState: CartState = {
  cartByUser: {},
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<AddToCartPayload>) => {
      const { userId, furniture } = action.payload;

      if (!userId) return;

      if (!state.cartByUser[userId]) {
        state.cartByUser[userId] = [];
      }

      const userCart = state.cartByUser[userId];

      const existingItem = userCart.find(
        (item) => item.furnitureId === furniture.$id,
      );

      if (existingItem) {
        if (existingItem.quantity < existingItem.stock) {
          existingItem.quantity += 1;
        }
      } else {
        userCart.push({
          furnitureId: furniture.$id,
          name: furniture.name,
          description: furniture.description,
          categoryId: furniture.categoryId,
          pricePerDay: furniture.pricePerDay,
          originalPrice: furniture.originalPrice,
          image: furniture.image,
          quantity: 1,
          stock: furniture.stock,
          isAvailable: furniture.isAvailable,
        });
      }
    },

    removeFromCart: (
      state,
      action: PayloadAction<RemoveFromCartPayload>,
    ) => {
      const { userId, furnitureId } = action.payload;

      if (!state.cartByUser[userId]) return;

      state.cartByUser[userId] = state.cartByUser[userId].filter(
        (item) => item.furnitureId !== furnitureId,
      );
    },

    updateCartQuantity: (
      state,
      action: PayloadAction<UpdateCartQuantityPayload>,
    ) => {
      const { userId, furnitureId, quantity } = action.payload;

      const userCart = state.cartByUser[userId];

      if (!userCart || quantity < 1) return;

      const item = userCart.find(
        (product) => product.furnitureId === furnitureId,
      );

      if (item) {
        item.quantity = Math.min(quantity, item.stock);
      }
    },

    clearCart: (state, action: PayloadAction<string>) => {
      const userId = action.payload;

      if (userId) {
        state.cartByUser[userId] = [];
      }
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateCartQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
