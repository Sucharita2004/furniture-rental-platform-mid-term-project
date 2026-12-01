
import {
  Box,
  Button,
  Divider,
  FormControlLabel,
  MenuItem,
  Paper,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import {
  FiGlobe,
  FiBell,
  FiSave,
} from "react-icons/fi";

const GeneralSettings = () => {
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
          <FiGlobe size={21} />
        </Box>

        <Box>
          <Typography fontSize={18} fontWeight={700} color="#17243D">
            General Settings
          </Typography>
          <Typography fontSize={13} color="#8490A3">
            Manage your store's basic information and preferences.
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 3, borderColor: "#EEF0F4" }} />

      <Typography fontWeight={700} fontSize={14} color="#17243D" mb={2.5}>
        Store Information
      </Typography>

      <Box
        display="grid"
        gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
        gap={2.5}
      >
        <TextField
          fullWidth
          label="Store Name"
          defaultValue="FurniRent"
          size="small"
        />

        <TextField
          fullWidth
          label="Support Email"
          defaultValue="support@furnirent.com"
          size="small"
        />

        <TextField
          fullWidth
          label="Contact Number"
          defaultValue="+91 98765 43210"
          size="small"
        />

        <TextField
          fullWidth
          label="Website URL"
          defaultValue="https://furnirent.com"
          size="small"
        />

        <TextField
          fullWidth
          select
          label="Default Currency"
          defaultValue="INR"
          size="small"
        >
          <MenuItem value="INR">INR - Indian Rupee (₹)</MenuItem>
          <MenuItem value="USD">USD - US Dollar ($)</MenuItem>
          <MenuItem value="EUR">EUR - Euro (€)</MenuItem>
        </TextField>

        <TextField
          fullWidth
          select
          label="Timezone"
          defaultValue="Asia/Kolkata"
          size="small"
        >
          <MenuItem value="Asia/Kolkata">India Standard Time (IST)</MenuItem>
          <MenuItem value="UTC">UTC</MenuItem>
          <MenuItem value="Europe/London">London</MenuItem>
        </TextField>
      </Box>

      <Divider sx={{ my: 3, borderColor: "#EEF0F4" }} />

      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <FiBell color="#A8873D" size={19} />
        <Typography fontWeight={700} fontSize={14} color="#17243D">
          Store Preferences
        </Typography>
      </Box>

      <Box
        sx={{
          border: "1px solid #EEF0F4",
          borderRadius: "12px",
          px: 2,
          py: 1,
          mb: 2,
        }}
      >
        <FormControlLabel
          control={<Switch defaultChecked color="success" />}
          label={
            <Box>
              <Typography fontSize={13.5} fontWeight={600} color="#26344D">
                Maintenance Mode
              </Typography>
              <Typography fontSize={12} color="#8993A5">
                Keep the storefront available to customers.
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
          py: 1,
        }}
      >
        <FormControlLabel
          control={<Switch defaultChecked color="success" />}
          label={
            <Box>
              <Typography fontSize={13.5} fontWeight={600} color="#26344D">
                Email Notifications
              </Typography>
              <Typography fontSize={12} color="#8993A5">
                Receive important store updates through email.
              </Typography>
            </Box>
          }
          sx={{ m: 0, width: "100%", justifyContent: "space-between" }}
          labelPlacement="start"
        />
      </Box>

      <Box display="flex" justifyContent="flex-end" mt={3}>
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
          Save Changes
        </Button>
      </Box>
    </Paper>
  );
};

export default GeneralSettings;
