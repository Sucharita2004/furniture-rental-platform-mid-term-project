
import {
  Box,
  Typography,
  Breadcrumbs,
  Link,
} from "@mui/material";

import {
  FiSettings,
  FiHome,
  FiChevronRight,
} from "react-icons/fi";

import GeneralSettings from "../../components/Admin/Settings/GeneralSettings";
import ProfileSettings from "../../components/Admin/Settings/ProfileSettings";
import SecuritySettings from "../../components/Admin/Settings/SecuritySettings";

const AdminSettings = () => {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#F6F7F9",
        p: { xs: 2, md: 3.5 },
      }}
    >
      {/* Page Header */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", md: "center" }}
        flexDirection={{ xs: "column", md: "row" }}
        gap={2}
        mb={3}
      >
        <Box>
          <Breadcrumbs
            separator={<FiChevronRight size={13} />}
            sx={{ mb: 1.2 }}
          >
            <Link
              underline="none"
              color="#8993A5"
              href="/admin"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.7,
                fontSize: 12,
              }}
            >
              <FiHome size={13} />
              Dashboard
            </Link>

            <Typography fontSize={12} color="#17243D" fontWeight={600}>
              Settings
            </Typography>
          </Breadcrumbs>

          <Typography
            fontSize={{ xs: 23, md: 28 }}
            fontWeight={800}
            color="#17243D"
            letterSpacing="-0.7px"
          >
            Settings
          </Typography>

          <Typography fontSize={13} color="#8993A5" mt={0.6}>
            Manage your store preferences, admin profile and security.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.2,
            px: 2,
            py: 1.2,
            borderRadius: "12px",
            backgroundColor: "#FFFFFF",
            border: "1px solid #E9ECF2",
          }}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: "10px",
              backgroundColor: "#F4F0E5",
              color: "#A8873D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FiSettings size={18} />
          </Box>

          <Box>
            <Typography fontSize={12} color="#8993A5">
              Control Panel
            </Typography>
            <Typography fontSize={13} fontWeight={700} color="#17243D">
              Store Configuration
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Settings Sections */}
      <Box display="flex" flexDirection="column" gap={3}>
        <GeneralSettings />
        <ProfileSettings />
        <SecuritySettings />
      </Box>
    </Box>
  );
};

export default AdminSettings;
