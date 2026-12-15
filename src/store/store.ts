import { combineReducers, configureStore } from "@reduxjs/toolkit";

import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";

import storage from "./storage";

import globalReducer from "./slice/global.slice";
import authReducer from "./slice/auth.slice";
import adminUsersReducer from "./slice/admin/adminUser.slice";
import categoryReducer from "./slice/admin/category.slice";
import adminFurnitureReducer from "./slice/admin/adminFurniture.slice";
import vendorFurnitureReducer from "./slice/vendor/vendorFurniture.slice";
import productReducer from "./slice/user/product.slice";
import cartReducer from "./slice/cart.slice";
import wishlistReducer from "./slice/wishlist.slice";
import orderReducer from "./slice/user/order.slice";
import checkoutReducer from "./slice/user/checkout.slice";
import contactReducer from "./slice/user/contact.slice";

const rootReducer = combineReducers({
  global: globalReducer,
  auth: authReducer,
  adminUsers: adminUsersReducer,
  category: categoryReducer,
  adminFurniture: adminFurnitureReducer,
  vendorFurniture: vendorFurnitureReducer,
  product: productReducer,
  cart: cartReducer,
  wishlist: wishlistReducer,
  order: orderReducer,
  checkout: checkoutReducer,
  contact: contactReducer,
});

const persistConfig = {
  key: "furnirent",
  version: 1,
  storage,
  whitelist: ["cart", "wishlist"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        warnAfter: 100,
      },
    }),
});

export const persistor = persistStore(store);

export default store;
