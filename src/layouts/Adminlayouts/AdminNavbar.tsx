
import {
  AppBar,
  Avatar,
  Box,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";

import {
  FiMenu,
  FiChevronRight,
  FiChevronDown,
} from "react-icons/fi";

interface AdminNavbarProps {
  drawerWidth: number;
  onMenuClick: () => void;
}

const AdminNavbar = ({
  drawerWidth,
  onMenuClick,
}: AdminNavbarProps) => {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: {
          xs: "100%",
          lg: `calc(100% - ${drawerWidth}px)`,
        },
        ml: {
          xs: 0,
          lg: `${drawerWidth}px`,
        },
        bgcolor: "#F8F7F4",
        color: "#17243D",
        borderBottom: "1px solid #EAE7E0",
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar
        sx={{
          minHeight: "74px !important",
          px: { xs: 2, sm: 3, md: 4 },
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        {/* Left Section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            minWidth: 0,
          }}
        >
          <IconButton
            onClick={onMenuClick}
            aria-label="Open sidebar"
            sx={{
              display: { xs: "flex", lg: "none" },
              width: 38,
              height: 38,
              color: "#17243D",
              bgcolor: "#EFEEE9",
              borderRadius: "10px",
              "&:hover": {
                bgcolor: "#E9E4D8",
              },
            }}
          >
            <FiMenu size={19} />
          </IconButton>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              component="h1"
              sx={{
                color: "#17243D",
                fontSize: { xs: 16, sm: 19 },
                fontWeight: 750,
                letterSpacing: "-0.5px",
                lineHeight: 1.4,
              }}
            >
              Admin Dashboard
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.7,
                mt: 0.3,
              }}
            >
              <Typography
                sx={{
                  color: "#A17B30",
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                FurniRent
              </Typography>

              <FiChevronRight size={11} color="#A5A29B" />

              <Typography
                sx={{
                  color: "#92918C",
                  fontSize: 11,
                  fontWeight: 500,
                }}
              >
                Overview
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Right Section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1.2, sm: 2.5 },
          }}
        >
      

          {/* Divider */}
          <Box
            sx={{
              display: { xs: "none", sm: "block" },
              height: 34,
              width: "1px",
              bgcolor: "#E6E2D9",
            }}
          />

          {/* Profile */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.2,
            }}
          >
            <Avatar
              sx={{
                width: 39,
                height: 39,
                bgcolor: "#17243D",
                color: "#E5C46B",
                fontSize: 15,
                fontWeight: 700,
                border: "2px solid #E9D8AD",
              }}
            >
              A
            </Avatar>

            <Box
              sx={{
                display: { xs: "none", sm: "block" },
              }}
            >
              <Typography
                sx={{
                  color: "#17243D",
                  fontSize: 12,
                  fontWeight: 750,
                }}
              >
                Admin
              </Typography>

              <Typography
                sx={{
                  color: "#92918C",
                  fontSize: 10,
                  mt: 0.3,
                }}
              >
                Store Manager
              </Typography>
            </Box>

            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                color: "#92918C",
                ml: 0.3,
              }}
            >
              <FiChevronDown size={15} />
            </Box>
          </Box>
        </Box>
      </Toolbar>

      {/* Subtle Bottom Accent */}
      <Box
        sx={{
          height: "2px",
          width: "100%",
          background:
            "linear-gradient(90deg, #17243D 0%, #B58B39 45%, #E9D8AD 100%)",
          opacity: 0.65,
        }}
      />
    </AppBar>
  );
};

export default AdminNavbar;
