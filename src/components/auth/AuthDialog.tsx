
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  Typography,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  handleAuthModeChange,
  handleCloseAuthDialog,
} from "../../store/slice/auth.slice";

import Login from "./Login";
import SignUp from "./SignUp";

const AuthDialog = () => {
  const dispatch = useAppDispatch();

  const { authDialog, authMode } = useAppSelector(
    (state) => state.auth
  );

  return (
    <Dialog
      open={authDialog}
      onClose={() => dispatch(handleCloseAuthDialog())}
      maxWidth={false}
      scroll="body"
      PaperProps={{
        sx: {
          width: { xs: "calc(100% - 24px)", sm: "850px" },
          maxWidth: "850px",
          height: { xs: "min(680px, calc(100dvh - 24px))", sm: "650px" },
          maxHeight: "calc(100dvh - 24px)",
          borderRadius: { xs: "18px", sm: "24px" },
          overflow: "hidden",
          boxSizing: "border-box",
          bgcolor: "#142139",
          boxShadow: "0 30px 100px rgba(0,0,0,0.4)",
          m: 1.5,
        },
      }}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: "rgba(8, 15, 28, 0.8)",
            backdropFilter: "blur(8px)",
          },
        },
      }}
    >
      <DialogContent
        sx={{
          p: 0,
          height: "100%",
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxSizing: "border-box",

          "&:last-child": {
            pb: 0,
          },

          "&::-webkit-scrollbar": {
            display: "none",
          },
        }}
      >
        {/* LOGIN / SIGNUP CONTENT */}

        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            minWidth: 0,
            overflow: "hidden",
            bgcolor: "#142139",
          }}
        >
          {authMode === "LOGIN" ? <Login /> : <SignUp />}
        </Box>

        {/* LOGIN / SIGNUP SWITCH */}

        <Box
          sx={{
            flexShrink: 0,
            py: 1,
            px: 2,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            bgcolor: "#142139",
            textAlign: "center",
          }}
        >
          {authMode === "LOGIN" ? (
            <Typography
              variant="body2"
              sx={{
                color: "#AAB5C5",
                fontSize: 11,
              }}
            >
              Don't have an account?

              <Button
                size="small"
                onClick={() =>
                  dispatch(handleAuthModeChange("SIGNUP"))
                }
                sx={{
                  color: "#DDBE70",
                  fontWeight: 800,
                  fontSize: 11,
                  ml: 0.5,
                  textTransform: "none",

                  "&:hover": {
                    bgcolor: "transparent",
                    color: "#FFFFFF",
                  },
                }}
              >
                Register
              </Button>
            </Typography>
          ) : (
            <Typography
              variant="body2"
              sx={{
                color: "#AAB5C5",
                fontSize: 11,
              }}
            >
              Already have an account?

              <Button
                size="small"
                onClick={() =>
                  dispatch(handleAuthModeChange("LOGIN"))
                }
                sx={{
                  color: "#DDBE70",
                  fontWeight: 800,
                  fontSize: 11,
                  ml: 0.5,
                  textTransform: "none",

                  "&:hover": {
                    bgcolor: "transparent",
                    color: "#FFFFFF",
                  },
                }}
              >
                Login
              </Button>
            </Typography>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AuthDialog;
