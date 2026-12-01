import { RouterProvider } from "react-router-dom";
import Routes from "./routes/Routes";
import { ThemeProvider } from "@emotion/react";
import adminTheme from "./theme/adminTheme";
import { CssBaseline } from "@mui/material";
import { Toaster } from "sonner";
import { Provider } from "react-redux";
import store from "./store/store";

function App() {
  return (
    <>
      <div className="w-full">
        <ThemeProvider theme={adminTheme}>
          <CssBaseline />
          <Toaster
            position="top-right"
            richColors
            closeButton
            duration={3000}
          />
          <Provider store={store}>
            <RouterProvider router={Routes} />
          </Provider>
        </ThemeProvider>
      </div>
    </>
  );
}

export default App;
