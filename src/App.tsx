import { RouterProvider } from "react-router-dom";
import Routes from "./routes/Routes";
import { ThemeProvider } from "@emotion/react";
import adminTheme from "./theme/adminTheme";
import { CssBaseline } from "@mui/material";
import { Toaster } from "sonner";
import { Provider } from "react-redux";
import store, { persistor } from "./store/store";
import { PersistGate } from "redux-persist/integration/react";

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider theme={adminTheme}>
          <CssBaseline />

          <Toaster
            position="top-right"
            richColors
            closeButton
            duration={3000}
          />

          <div className="w-full">
            <RouterProvider router={Routes} />
          </div>
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
