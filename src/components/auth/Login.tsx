import { Box, Button, CircularProgress, Typography } from "@mui/material";

import { ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

import DynamicInput from "./common/DynamicInput";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import type { LoginPayload } from "../../types/interface/auth/login.interface";

import { loginSchema } from "../../services/validation/login.validation";

import { loginInputData } from "../../services/json/auth/login.json";

import { loginUserThunk } from "../../store/slice/auth.slice";
import store from "../../store/store";

const Login = () => {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const { isLoading } = useAppSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginPayload>({
    resolver: yupResolver(loginSchema),
  });

  const handleLogin = async (data: LoginPayload) => {
    try {
      const response = await dispatch(loginUserThunk(data)).unwrap();

      console.log("LOGIN RESPONSE:", response);

      console.log("AUTH STATE AFTER LOGIN:", store.getState().auth);

      const role = response.data?.role;

      if (role === "admin") {
        toast.success("Admin Login Successfully");
        navigate("/admin");
      } else if (role === "vendor") {
        toast.success("Vendor Login Successfully");
        navigate("/vendor");
      } else {
        toast.success("User Login Successfully");
        navigate("/");
      }
    } catch (error) {
      console.log("LOGIN ERROR:", error);

      toast.error(
        typeof error === "string" ? error : "Login failed. Please try again.",
      );
    }
  };
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "0.95fr 1.05fr" },
        width: "100%",
        height: "100%",
        minHeight: { xs: "auto", sm: 540 },
        overflow: "hidden",
        borderRadius: { xs: "18px", sm: "24px" },
        bgcolor: "#17243D",
      }}
    >
      {/* LEFT IMAGE SECTION */}

      <Box
        sx={{
          position: "relative",
          display: { xs: "none", sm: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          minWidth: 0,
          p: 3.5,
          color: "#FFFFFF",
          backgroundImage: `
            linear-gradient(
              180deg,
              rgba(16,27,43,0.10) 0%,
              rgba(16,27,43,0.92) 100%
            ),
            url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200)
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: 20,
            fontWeight: 900,
            letterSpacing: 2,
          }}
        >
          FURNI
          <Box component="span" sx={{ color: "#DDBE70" }}>
            RENT.
          </Box>
        </Typography>

        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              color: "#DDBE70",
              mb: 2,
            }}
          >
            <Sparkles size={16} />

            <Typography
              sx={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 2.5,
              }}
            >
              LIVE BEAUTIFULLY
            </Typography>
          </Box>

          <Typography
            sx={{
              fontFamily: "Georgia, serif",
              fontSize: 38,
              lineHeight: 1.15,
              fontWeight: 400,
            }}
          >
            Make your space
            <Box
              component="span"
              sx={{
                display: "block",
                color: "#DDBE70",
                fontStyle: "italic",
              }}
            >
              feel like home.
            </Box>
          </Typography>

          <Typography
            sx={{
              mt: 2,
              fontSize: 12,
              lineHeight: 1.8,
              color: "#E5E7EB",
              maxWidth: 270,
            }}
          >
            Beautiful furniture, flexible living. Find pieces that tell your
            story.
          </Typography>
        </Box>

        <Box
          sx={{
            borderTop: "1px solid rgba(255,255,255,0.25)",
            pt: 2,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Typography sx={{ fontSize: 9, letterSpacing: 1 }}>
            YOUR SPACE. YOUR STYLE.
          </Typography>

          <Typography sx={{ fontSize: 9, color: "#DDBE70" }}>
            FURNIRENT © 2026
          </Typography>
        </Box>
      </Box>

      {/* RIGHT LOGIN SECTION */}

      <Box
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          minWidth: 0,
          px: { xs: 3, sm: 3.5, md: 4 },
          py: { xs: 4, sm: 3 },
          bgcolor: "#17243D",
          backgroundImage:
            "radial-gradient(circle at 100% 0%, rgba(221,190,112,0.12), transparent 38%)",

          // INPUT FIELD STYLE
          "& .MuiOutlinedInput-root": {
            bgcolor: "#243550",
            color: "#FFFFFF",
            borderRadius: "12px",

            "& fieldset": {
              borderColor: "#526078",
              borderRadius: "12px",
            },

            "&:hover fieldset": {
              borderColor: "#DDBE70",
            },

            "&.Mui-focused fieldset": {
              borderColor: "#DDBE70",
            },
          },

          // INPUT TYPING TEXT COLOR
          "& .MuiInputBase-input": {
            color: "#FFFFFF !important",
            WebkitTextFillColor: "#FFFFFF",
            caretColor: "#FFFFFF",
          },

          "& .MuiInputBase-input:focus": {
            color: "#FFFFFF !important",
            WebkitTextFillColor: "#FFFFFF",
          },

          // INPUT LABEL COLOR
          "& .MuiInputLabel-root": {
            color: "#AAB5C5",
          },

          "& .MuiInputLabel-root.Mui-focused": {
            color: "#DDBE70",
          },

          // PLACEHOLDER COLOR
          "& .MuiInputBase-input::placeholder": {
            color: "#AAB5C5",
            WebkitTextFillColor: "#AAB5C5",
            opacity: 1,
          },

          // CHROME AUTOFILL FIX
          "& .MuiInputBase-input:-webkit-autofill": {
            WebkitBoxShadow: "0 0 0 100px #243550 inset",
            WebkitTextFillColor: "#FFFFFF",
            caretColor: "#FFFFFF",
            borderRadius: "12px",
          },

          "& .MuiFormHelperText-root": {
            ml: 0,
          },
        }}
      >
        {/* HEADING */}

        <Box sx={{ mb: 3 }}>
          <Typography
            sx={{
              color: "#DDBE70",
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: 2.5,
              mb: 1.2,
            }}
          >
            YOUR JOURNEY CONTINUES
          </Typography>

          <Typography
            sx={{
              color: "#FFFFFF",
              fontFamily: "Georgia, serif",
              fontSize: { xs: 32, sm: 35 },
              fontWeight: 500,
              lineHeight: 1.15,
            }}
          >
            Welcome
            <Box
              component="span"
              sx={{
                color: "#DDBE70",
                fontStyle: "italic",
                ml: 1,
              }}
            >
              back.
            </Box>
          </Typography>

          <Typography
            sx={{
              color: "#AAB5C5",
              fontSize: 11,
              mt: 1,
            }}
          >
            Sign in to continue your FurniRent experience.
          </Typography>
        </Box>

        {/* LOGIN FORM */}

        <Box
          component="form"
          onSubmit={handleSubmit(handleLogin)}
          noValidate
          sx={{ width: "100%" }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {loginInputData.map((input) => (
              <Box key={input.name}>
                <DynamicInput
                  label={input.label}
                  type={input.type}
                  placeholder={input.placeholder}
                  error={!!errors[input.name]}
                  helperText={errors[input.name]?.message}
                  register={register(input.name)}
                />
              </Box>
            ))}
          </Box>

          {/* SUBMIT BUTTON */}

          <Button
            type="submit"
            fullWidth
            disabled={isLoading}
            endIcon={!isLoading ? <ArrowUpRight size={18} /> : undefined}
            sx={{
              mt: 3,
              py: 1.5,
              borderRadius: "10px",
              bgcolor: "#DDBE70",
              color: "#17243D",
              fontSize: 13,
              fontWeight: 800,
              textTransform: "none",
              letterSpacing: 0.5,
              transition: "all 0.3s ease",

              "&:hover": {
                bgcolor: "#C9A956",
                transform: "translateY(-2px)",
              },

              "&.Mui-disabled": {
                bgcolor: "#8D805D",
                color: "#17243D",
              },
            }}
          >
            {isLoading ? (
              <CircularProgress size={21} sx={{ color: "#17243D" }} />
            ) : (
              "Sign In to Your Account"
            )}
          </Button>
        </Box>

        {/* SIGNUP LINK */}

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
            mt: 2.5,
            gap: 0.5,
          }}
        >
          <Typography sx={{ fontSize: 11, color: "#AAB5C5" }}>
            New to FurniRent?
          </Typography>
        </Box>

        {/* SECURITY FOOTER */}

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 0.8,
            mt: 2.5,
          }}
        >
          <ShieldCheck size={13} color="#DDBE70" />

          <Typography
            sx={{
              fontSize: 9,
              color: "#8491A4",
              letterSpacing: 0.7,
            }}
          >
            YOUR ACCOUNT IS SAFE &amp; SECURE
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Login;
