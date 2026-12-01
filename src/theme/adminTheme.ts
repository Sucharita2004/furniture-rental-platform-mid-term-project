import { createTheme } from "@mui/material/styles";

const adminTheme = createTheme({
  palette: {
    primary: {
      main: "#17243D",
    },
    secondary: {
      main: "#DDBE70",
    },
    background: {
      default: "#FFF9FA",
      paper: "#FFFFFF",
    },
  },

  typography: {
    fontFamily: '"Roboto", Arial, sans-serif',
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 12,
  },
});

export default adminTheme;