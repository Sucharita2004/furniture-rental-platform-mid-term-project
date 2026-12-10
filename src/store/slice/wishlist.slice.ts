import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AddToWishlistPayload, RemoveFromWishlistPayload, WishlistState } from "../../types/interface/User/Wishlist.interface";

const initialState: WishlistState = {
  wishlistByUser: {},
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,

  reducers: {
    addToWishlist: (state, action: PayloadAction<AddToWishlistPayload>) => {
      const { userId, furniture } = action.payload;

      if (!userId) return;

      if (!state.wishlistByUser[userId]) {
        state.wishlistByUser[userId] = [];
      }

      const userWishlist = state.wishlistByUser[userId];

      const exists = userWishlist.some(
        (item) => item.furnitureId === furniture.$id,
      );

      if (!exists) {
        userWishlist.push({
          furnitureId: furniture.$id,
          name: furniture.name,
          description: furniture.description,
          categoryId: furniture.categoryId,
          pricePerDay: furniture.pricePerDay,
          originalPrice: furniture.originalPrice,
          image: furniture.image,
          stock: furniture.stock,
          isAvailable: furniture.isAvailable,
        });
      }
    },

    removeFromWishlist: (
      state,
      action: PayloadAction<RemoveFromWishlistPayload>,
    ) => {
      const { userId, furnitureId } = action.payload;

      if (!state.wishlistByUser[userId]) return;

      state.wishlistByUser[userId] = state.wishlistByUser[userId].filter(
        (item) => item.furnitureId !== furnitureId,
      );
    },

    clearWishlist: (state, action: PayloadAction<string>) => {
      const userId = action.payload;

      if (userId) {
        state.wishlistByUser[userId] = [];
      }
    },
  },
});

export const { addToWishlist, removeFromWishlist, clearWishlist } =
  wishlistSlice.actions;

export default wishlistSlice.reducer;
