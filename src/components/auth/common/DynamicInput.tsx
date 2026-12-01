import {
  TextField,
  Typography,
  IconButton,
  InputAdornment,
} from "@mui/material";

import { Eye, EyeOff } from "lucide-react";

import type { DynamicInputProps } from "../../../types/interface/auth/dynamicInput.interface";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import { togglePasswordVisibility } from "../../../store/slice/auth.slice";

const DynamicInput = ({
  label,
  type,
  placeholder,
  register,
  error,
  helperText,
  textColor = "#000000",
}: DynamicInputProps) => {
  const dispatch = useAppDispatch();

  const { passwordVisibility } = useAppSelector((state) => state.auth);

  const isPasswordField = type === "password";

  const handlePasswordToggle = () => {
    dispatch(togglePasswordVisibility());
  };

  return (
    <div>
      <Typography
        variant="body2"
        sx={{
          mb: 0.5,
          paddingBottom: "3px",
          color: "#DDBE70",
          fontSize: "12px",
          fontWeight: 600,
          letterSpacing: "0.5px",
        }}
      >
        {label}
      </Typography>

      <TextField
        {...register}
        fullWidth
        type={
          isPasswordField ? (passwordVisibility ? "text" : "password") : type
        }
        placeholder={placeholder}
        error={error}
        helperText={helperText}
        size="small"
        variant="outlined"
        slotProps={{
          input: {
            endAdornment: isPasswordField && (
              <InputAdornment position="end">
                <IconButton
                  onClick={handlePasswordToggle}
                  edge="end"
                  type="button"
                  aria-label={
                    passwordVisibility ? "Hide password" : "Show password"
                  }
                  sx={{
                    color: "#DDBE70",
                    "&:hover": {
                      color: "#F0D99B",
                      bgcolor: "rgba(221,190,112,0.10)",
                    },
                  }}
                >
                  {passwordVisibility ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 0,
            bgcolor: "rgba(255,255,255,0.045)",
            color: "#FFFFFF",

            "& fieldset": {
              borderColor: "rgba(221,190,112,0.25)",
            },

            "&:hover fieldset": {
              borderColor: "#DDBE70",
            },

            "&.Mui-focused fieldset": {
              borderColor: "#DDBE70",
              borderWidth: "1px",
            },

            "&.Mui-error fieldset": {
              borderColor: "#F87171",
            },
          },

          "& .MuiInputBase-input": {
            color: `${textColor} !important`,
            WebkitTextFillColor: textColor,
            caretColor: "#DDBE70",
            opacity: 1,
            py: 1.5,
            fontSize: 13,
          },

          "& .MuiInputBase-input::placeholder": {
            color: "#8792A5 !important",
            WebkitTextFillColor: "#8792A5",
            opacity: 1,
          },

          "& .MuiFormHelperText-root": {
            mx: 0,
            fontSize: 11,
          },
        }}
      />
    </div>
  );
};

export default DynamicInput;
