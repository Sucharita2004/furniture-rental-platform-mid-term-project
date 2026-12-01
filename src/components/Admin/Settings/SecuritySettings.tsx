
import {
  Box,
  Button,
  Divider,
  FormControlLabel,
  Paper,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import {
  FiAlertCircle,
  FiCheckCircle,
  FiKey,
  FiLock,
  FiMonitor,
  FiShield,
} from "react-icons/fi";

const SecuritySettings = () => {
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
          <FiShield size={21} />
        </Box>

        <Box>
          <Typography fontSize={18} fontWeight={700} color="#17243D">
            Security Settings
          </Typography>
          <Typography fontSize={13} color="#8490A3">
            Protect your account and manage login security.
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 3, borderColor: "#EEF0F4" }} />

      <Box display="flex" alignItems="center" gap={1} mb={2.5}>
        <FiLock size={18} color="#A8873D" />
        <Typography fontSize={14} fontWeight={700} color="#17243D">
          Change Password
        </Typography>
      </Box>

      <Box display="grid" gap={2.5}>
        <TextField
          fullWidth
          type="password"
          label="Current Password"
          placeholder="Enter current password"
          size="small"
        />

        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
          gap={2.5}
        >
          <TextField
            fullWidth
            type="password"
            label="New Password"
            placeholder="Enter new password"
            size="small"
          />

          <TextField
            fullWidth
            type="password"
            label="Confirm New Password"
            placeholder="Confirm new password"
            size="small"
          />
        </Box>
      </Box>

      <Box
        display="flex"
        alignItems="flex-start"
        gap={1.5}
        sx={{
          mt: 2.5,
          p: 2,
          borderRadius: "12px",
          backgroundColor: "#F8F9FB",
          border: "1px solid #EEF0F4",
        }}
      >
        <FiAlertCircle size={18} color="#A8873D" />

        <Box>
          <Typography fontSize={12.5} fontWeight={700} color="#26344D">
            Password Requirements
          </Typography>
          <Typography fontSize={12} color="#8993A5" mt={0.5}>
            Use at least 8 characters, including uppercase and lowercase
            letters, a number, and a special character.
          </Typography>
        </Box>
      </Box>

      <Box display="flex" justifyContent="flex-end" mt={2.5}>
        <Button
          variant="contained"
          startIcon={<FiKey />}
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
          Update Password
        </Button>
      </Box>

      <Divider sx={{ my: 3, borderColor: "#EEF0F4" }} />

      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <FiShield size={18} color="#A8873D" />
        <Typography fontSize={14} fontWeight={700} color="#17243D">
          Login Protection
        </Typography>
      </Box>

      <Box
        sx={{
          border: "1px solid #EEF0F4",
          borderRadius: "12px",
          px: 2,
          py: 1.5,
          mb: 2,
        }}
      >
        <FormControlLabel
          control={<Switch defaultChecked color="success" />}
          label={
            <Box>
              <Typography fontSize={13.5} fontWeight={600} color="#26344D">
                Two-Factor Authentication
              </Typography>
              <Typography fontSize={12} color="#8993A5">
                Add an extra layer of protection to your account.
              </Typography>
            </Box>
          }
          sx={{ m: 0, width: "100%", justifyContent: "space-between" }}
          labelPlacement="start"
        />
      </Box>

      <Box
        sx={{
          border: "1px solid #EEF0F4",
          borderRadius: "12px",
          px: 2,
          py: 1.5,
        }}
      >
        <FormControlLabel
          control={<Switch defaultChecked color="success" />}
          label={
            <Box>
              <Typography fontSize={13.5} fontWeight={600} color="#26344D">
                Login Alerts
              </Typography>
              <Typography fontSize={12} color="#8993A5">
                Get notified when a new login is detected.
              </Typography>
            </Box>
          }
          sx={{ m: 0, width: "100%", justifyContent: "space-between" }}
          labelPlacement="start"
        />
      </Box>

      <Divider sx={{ my: 3, borderColor: "#EEF0F4" }} />

      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <FiMonitor size={18} color="#A8873D" />
        <Typography fontSize={14} fontWeight={700} color="#17243D">
          Recent Login Activity
        </Typography>
      </Box>

      <Box
        sx={{
          p: 2,
          border: "1px solid #EEF0F4",
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Box display="flex" alignItems="center" gap={1.5}>
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: "10px",
              backgroundColor: "#EEF7F1",
              color: "#34865B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FiMonitor size={18} />
          </Box>

          <Box>
            <Typography fontSize={13} fontWeight={700} color="#26344D">
              Windows · Chrome Browser
            </Typography>
            <Typography fontSize={11.5} color="#8993A5">
              Kolkata, India · Current session
            </Typography>
          </Box>
        </Box>

        <Box display="flex" alignItems="center" gap={0.7}>
          <FiCheckCircle color="#34865B" size={15} />
          <Typography fontSize={11.5} color="#34865B" fontWeight={600}>
            Active
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
};

export default SecuritySettings;
