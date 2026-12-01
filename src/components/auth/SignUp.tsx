
import {
  Box,
  Button,
  CircularProgress,
  Typography,
} from "@mui/material";

import {
  House,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { toast } from "sonner";

import DynamicInput from "./common/DynamicInput";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import type { SignupPayload } from "../../types/interface/auth/signup.interface";

import { signupSchema } from "../../services/validation/signup.validation";

import { registerUserThunk } from "../../store/slice/auth.slice";

import { signupInputData } from "../../services/json/auth/signup.json";

const SignUp = () => {
  const dispatch = useAppDispatch();

  const { isLoading, isError } = useAppSelector(
    (state) => state.auth
  );

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupPayload>({
    resolver: yupResolver(signupSchema),
  });

  const onSubmit = async (data: SignupPayload) => {
    try {
      const response = await dispatch(
        registerUserThunk(data)
      ).unwrap();

      console.log("Response coming in signup form:", response);

      if (response.success) {
        toast.success(response.message);
        reset();
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.log("Signup Error:", error);
    }
  };

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "0.9fr 1.1fr",
        },
        width: "100%",
        height: "100%",
        minWidth: 0,
        minHeight: 0,
        boxSizing: "border-box",
        overflow: "hidden",
        bgcolor: "#142139",
      }}
    >
      {/* LEFT SECTION */}

      <Box
        sx={{
          position: "relative",
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          overflow: "hidden",
          minWidth: 0,
          bgcolor: "#202D40",
          color: "#FFFFFF",

          backgroundImage: `
            linear-gradient(
              180deg,
              rgba(17,27,44,0.65) 0%,
              rgba(17,27,44,0.25) 40%,
              rgba(17,27,44,0.95) 100%
            ),
            url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85)
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          p: { md: 3.5, lg: 4.5 },
        }}
      >
        {/* BRAND */}

        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <House size={23} color="#DDBE70" />

            <Typography
              sx={{
                fontSize: 20,
                fontWeight: 900,
                letterSpacing: 3,
              }}
            >
              FURNI
              <Box
                component="span"
                sx={{ color: "#DDBE70" }}
              >
                RENT.
              </Box>
            </Typography>
          </Box>

          <Typography
            sx={{
              ml: 4,
              mt: 0.5,
              fontSize: 8,
              letterSpacing: 4,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            LIVE WITH ELEGANCE
          </Typography>
        </Box>

        {/* CENTER CONTENT */}

        <Box sx={{ mb: 2 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              mb: 3,
            }}
          >
            <Box
              sx={{
                width: 32,
                height: "1px",
                bgcolor: "#DDBE70",
              }}
            />

            <Typography
              sx={{
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: 3,
                color: "#DDBE70",
              }}
            >
              THE ART OF LIVING
            </Typography>
          </Box>

          <Typography
            sx={{
              fontSize: 42,
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: -1,
            }}
          >
            Make Room
            <br />
            For Better
            <br />

            <Box
              component="span"
              sx={{
                fontFamily: "Georgia, serif",
                fontStyle: "italic",
                color: "#DDBE70",
              }}
            >
              Living.
            </Box>
          </Typography>

          <Typography
            sx={{
              mt: 2.5,
              maxWidth: 260,
              fontSize: 12,
              lineHeight: 2,
              color: "rgba(255,255,255,0.7)",
            }}
          >
            Your dream space deserves beautiful furniture.
            Discover a new way to style your home with FurniRent.
          </Typography>

          {/* FEATURE */}

          <Box
            sx={{
              mt: 4,
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                border: "1px solid rgba(221,190,112,0.5)",
                bgcolor: "rgba(221,190,112,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CheckCircle2 size={17} color="#DDBE70" />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: 0.5,
                }}
              >
                A SPACE THAT FEELS LIKE YOU
              </Typography>

              <Typography
                sx={{
                  mt: 0.5,
                  fontSize: 9,
                  color: "rgba(255,255,255,0.55)",
                }}
              >
                Curated furniture. Beautiful living.
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* BOTTOM */}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.2)",
            pt: 2,
          }}
        >
          <Typography
            sx={{
              fontSize: 8,
              letterSpacing: 2,
              color: "rgba(255,255,255,0.6)",
            }}
          >
            DESIGNED FOR BETTER LIVING
          </Typography>

          <Typography
            sx={{
              fontSize: 9,
              fontWeight: 600,
              color: "#DDBE70",
            }}
          >
            EST. FURNIRENT
          </Typography>
        </Box>
      </Box>

      {/* RIGHT SIGNUP SECTION */}

      <Box
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",

          minWidth: 0,
          minHeight: 0,
          width: "100%",
          height: "100%",
          boxSizing: "border-box",

          overflowY: "auto",
          overflowX: "hidden",

          scrollbarWidth: "none",
          "&::-webkit-scrollbar": {
            display: "none",
          },

          bgcolor: "#142139",
          px: { xs: 3, sm: 3.5, md: 4 },
          py: { xs: 2.5, sm: 2.5, md: 2.5 },

          // INPUT LABEL

          "& .MuiInputLabel-root": {
            color: "#C0C8D4",
          },

          "& .MuiInputLabel-root.Mui-focused": {
            color: "#DDBE70",
          },

          // INPUT ROOT

          "& .MuiOutlinedInput-root": {
            color: "#FFFFFF",
            bgcolor: "#24334D",
            borderRadius: "10px",

            "& fieldset": {
              borderColor: "rgba(255,255,255,0.18)",
            },

            "&:hover fieldset": {
              borderColor: "#DDBE70",
            },

            "&.Mui-focused fieldset": {
              borderColor: "#DDBE70",
            },
          },

          // INPUT TEXT

          "& .MuiInputBase-input": {
            color: "#FFFFFF !important",
            caretColor: "#DDBE70",
            fontSize: 12,
          },

          "& .MuiInputBase-input::placeholder": {
            color: "#A7B1C2",
            opacity: 1,
          },

          // CHROME AUTOFILL FIX

          "& .MuiInputBase-input:-webkit-autofill": {
            WebkitBoxShadow: "0 0 0 100px #24334D inset",
            WebkitTextFillColor: "#FFFFFF",
            caretColor: "#DDBE70",
            transition: "background-color 9999s ease-in-out 0s",
          },

          "& .MuiInputBase-input:-webkit-autofill:hover": {
            WebkitBoxShadow: "0 0 0 100px #24334D inset",
            WebkitTextFillColor: "#FFFFFF",
          },

          "& .MuiInputBase-input:-webkit-autofill:focus": {
            WebkitBoxShadow: "0 0 0 100px #24334D inset",
            WebkitTextFillColor: "#FFFFFF",
          },

          // ERROR TEXT

          "& .MuiFormHelperText-root": {
            ml: 0,
          },
        }}
      >
        {/* DECORATIVE BACKGROUND */}

        <Box
          sx={{
            position: "absolute",
            width: 250,
            height: 250,
            right: -100,
            top: -100,
            borderRadius: "50%",
            border: "1px solid rgba(221,190,112,0.1)",
            pointerEvents: "none",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 180,
            height: 180,
            right: -50,
            top: -50,
            borderRadius: "50%",
            border: "1px solid rgba(221,190,112,0.1)",
            pointerEvents: "none",
          }}
        />

        {/* FORM HEADER */}

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            mb: 2.5,
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              border: "1px solid rgba(221,190,112,0.2)",
              bgcolor: "rgba(221,190,112,0.07)",
              borderRadius: 10,
              px: 1.5,
              py: 0.8,
              mb: 2,
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                bgcolor: "#DDBE70",
              }}
            />

            <Typography
              sx={{
                fontSize: 8,
                fontWeight: 700,
                letterSpacing: 2,
                color: "#DDBE70",
              }}
            >
              CREATE YOUR ACCOUNT
            </Typography>
          </Box>

          <Typography
            sx={{
              fontSize: { xs: 27, sm: 30 },
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 1.2,
            }}
          >
            Let's Get You

            <Box
              component="span"
              sx={{
                ml: 1,
                fontFamily: "Georgia, serif",
                fontStyle: "italic",
                color: "#DDBE70",
              }}
            >
              Started.
            </Box>
          </Typography>

          <Typography
            sx={{
              mt: 1,
              fontSize: 11,
              lineHeight: 1.8,
              color: "#A7B1C2",
            }}
          >
            Create your account and bring your dream space to life.
          </Typography>

          {/* PROGRESS INDICATOR */}

          <Box
            sx={{
              mt: 2.5,
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                width: 28,
                height: 28,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                bgcolor: "#DDBE70",
                color: "#142139",
              }}
            >
              <CheckCircle2 size={14} />
            </Box>

            <Box
              sx={{
                flex: 1,
                height: "1px",
                background:
                  "linear-gradient(to right, #DDBE70, rgba(221,190,112,0.2))",
              }}
            />

            <Box
              sx={{
                width: 28,
                height: 28,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                border: "1px solid rgba(221,190,112,0.4)",
                color: "#DDBE70",
              }}
            >
              <ShieldCheck size={13} />
            </Box>
          </Box>

          <Box
            sx={{
              mt: 1,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Typography
              sx={{
                fontSize: 8,
                fontWeight: 700,
                letterSpacing: 1,
                color: "#DDBE70",
              }}
            >
              YOUR DETAILS
            </Typography>

            <Typography
              sx={{
                fontSize: 8,
                fontWeight: 700,
                letterSpacing: 1,
                color: "#8290A5",
              }}
            >
              SECURE ACCOUNT
            </Typography>
          </Box>
        </Box>

        {/* SIGNUP FORM */}

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          sx={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            minWidth: 0,
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
              },
              columnGap: 1.5,
              rowGap: 1.5,
              minWidth: 0,
            }}
          >
            {signupInputData.map((input) => (
              <Box
                key={input.name}
                sx={{
                  gridColumn:
                    input.name === "confirmPassword"
                      ? "1 / -1"
                      : "auto",
                  minWidth: 0,
                }}
              >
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

          {/* ERROR MESSAGE */}

          {isError && (
            <Typography
              color="error"
              variant="body2"
              sx={{ mt: 1 }}
            >
              {isError}
            </Typography>
          )}

          {/* SUBMIT BUTTON */}

          <Button
            type="submit"
            fullWidth
            disabled={isLoading}
            endIcon={
              !isLoading ? <ArrowRight size={17} /> : undefined
            }
            sx={{
              mt: 2.5,
              py: 1.5,
              borderRadius: "10px",
              bgcolor: "#DDBE70",
              color: "#142139",
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1,
              textTransform: "uppercase",
              boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease",

              "&:hover": {
                bgcolor: "#EBCB82",
                transform: "translateY(-2px)",
              },

              "&.Mui-disabled": {
                bgcolor: "#8D805D",
                color: "#142139",
              },
            }}
          >
            {isLoading ? (
              <CircularProgress
                size={21}
                sx={{ color: "#142139" }}
              />
            ) : (
              "Create My Account"
            )}
          </Button>

          {/* SECURITY FOOTER */}

          <Box
            sx={{
              mt: 1.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 0.8,
            }}
          >
            <ShieldCheck size={12} color="#DDBE70" />

            <Typography
              sx={{
                fontSize: 9,
                color: "#8290A5",
              }}
            >
              Your information is protected and secure.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default SignUp;
