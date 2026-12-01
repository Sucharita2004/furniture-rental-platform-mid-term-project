
import {
  Avatar,
  Box,
  Button,
  Divider,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import {
  FiCamera,
  FiMail,
  FiPhone,
  FiSave,
  FiUser,
} from "react-icons/fi";

const ProfileSettings = () => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2.5, md: 3.5 },
        borderRadius: "18px",
        border: "1px solid #E9ECF2",
        backgroundColor: "#FFFFFF",
      }}
    >
      <Box display="flex" alignItems="center" gap={1.5} mb={1}>
        <Box
          sx={{
            width: 43,
            height: 43,
            borderRadius: "12px",
            backgroundColor: "#F4F0E5",
            color: "#A8873D",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FiUser size={21} />
        </Box>

        <Box>
          <Typography fontSize={18} fontWeight={700} color="#17243D">
            Profile Settings
          </Typography>
          <Typography fontSize={13} color="#8490A3">
            Manage your personal information and admin profile.
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 3, borderColor: "#EEF0F4" }} />

      <Box
        display="flex"
        alignItems="center"
        gap={2.5}
        flexWrap="wrap"
        mb={3.5}
      >
        <Box position="relative">
          <Avatar
            sx={{
              width: 88,
              height: 88,
              backgroundColor: "#17243D",
              color: "#E5C46B",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            A
          </Avatar>

          <Box
            sx={{
              position: "absolute",
              right: -3,
              bottom: 0,
              width: 30,
              height: 30,
              borderRadius: "50%",
              backgroundColor: "#DDBE70",
              color: "#17243D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "3px solid #FFFFFF",
              cursor: "pointer",
            }}
          >
            <FiCamera size={14} />
          </Box>
        </Box>

        <Box>
          <Typography fontSize={15} fontWeight={700} color="#17243D">
            Admin Profile
          </Typography>
          <Typography fontSize={12.5} color="#8993A5" mt={0.5}>
            JPG or PNG format. Recommended size 400 × 400 px.
          </Typography>

          <Button
            size="small"
            sx={{
              mt: 1,
              color: "#A8873D",
              textTransform: "none",
              fontWeight: 700,
              px: 0,
            }}
          >
            Change Profile Photo
          </Button>
        </Box>
      </Box>

      <Typography fontSize={14} fontWeight={700} color="#17243D" mb={2.5}>
        Personal Information
      </Typography>

      <Box
        display="grid"
        gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
        gap={2.5}
      >
        <TextField
          fullWidth
          label="Full Name"
          defaultValue="Admin User"
          size="small"
          InputProps={{
            startAdornment: (
              <Box mr={1} display="flex" color="#8993A5">
                <FiUser size={16} />
              </Box>
            ),
          }}
        />

        <TextField
          fullWidth
          label="Email Address"
          defaultValue="admin@furnirent.com"
          size="small"
          InputProps={{
            startAdornment: (
              <Box mr={1} display="flex" color="#8993A5">
                <FiMail size={16} />
              </Box>
            ),
          }}
        />

        <TextField
          fullWidth
          label="Phone Number"
          defaultValue="+91 98765 43210"
          size="small"
          InputProps={{
            startAdornment: (
              <Box mr={1} display="flex" color="#8993A5">
                <FiPhone size={16} />
              </Box>
            ),
          }}
        />

        <TextField
          fullWidth
          label="Role"
          defaultValue="Super Administrator"
          size="small"
          disabled
        />

        <TextField
          fullWidth
          label="Department"
          defaultValue="Administration"
          size="small"
        />

        <TextField
          fullWidth
          label="Location"
          defaultValue="Kolkata, India"
          size="small"
        />
      </Box>

      <Divider sx={{ my: 3, borderColor: "#EEF0F4" }} />

      <Box display="flex" justifyContent="flex-end">
        <Button
          variant="contained"
          startIcon={<FiSave />}
          sx={{
            backgroundColor: "#17243D",
            color: "#FFFFFF",
            px: 3,
            py: 1.1,
            borderRadius: "9px",
            textTransform: "none",
            fontWeight: 600,
            "&:hover": { backgroundColor: "#263957" },
          }}
        >
          Update Profile
        </Button>
      </Box>
    </Paper>
  );
};

export default ProfileSettings;
