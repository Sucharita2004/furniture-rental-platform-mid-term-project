import { configureStore } from "@reduxjs/toolkit";
import globalReducer from "./slice/global.slice";
import authReducer from "./slice/auth.slice";
import adminUsersReducer from "./slice/admin/adminUser.slice";
import categoryReducer from "./slice/admin/category.slice";
const store = configureStore({
  reducer: {
    global: globalReducer,
    auth: authReducer,
    adminUsers: adminUsersReducer,
    category: categoryReducer,
  },
});

export default store;
