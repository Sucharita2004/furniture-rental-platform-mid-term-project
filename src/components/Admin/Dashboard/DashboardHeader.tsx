
import { Box, Button, Typography } from "@mui/material";
import {
  FiArrowUpRight,
  FiCalendar,
  FiTrendingUp,
  FiPackage,
} from "react-icons/fi";

const DashboardHeader = () => {
  return (
    <Box
      sx={{
        position: "relative",
        minHeight: { xs: 245, md: 265 },
        p: { xs: 2.5, sm: 3.5, md: 4 },
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        borderRadius: "22px",
        color: "#FFFFFF",
        background:
          "linear-gradient(112deg, #111D32 0%, #1B2D49 58%, #304461 100%)",
        boxShadow: "0 16px 38px rgba(23,36,61,0.16)",
        "&::before": {
          content: '""',
          position: "absolute",
          width: 280,
          height: 280,
          borderRadius: "50%",
          border: "1px solid rgba(221,190,112,0.18)",
          right: { xs: -130, md: 180 },
          top: -170,
        },
        "&::after": {
          content: '""',
          position: "absolute",
          width: 210,
          height: 210,
          borderRadius: "50%",
          background: "rgba(221,190,112,0.07)",
          right: { xs: -90, md: 90 },
          bottom: -145,
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 3,
        }}
      >
        <Box sx={{ maxWidth: 620 }}>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              px: 1.4,
              py: 0.8,
              mb: 2,
              borderRadius: 10,
              border: "1px solid rgba(221,190,112,0.3)",
              bgcolor: "rgba(221,190,112,0.10)",
            }}
          >
            <FiCalendar size={12} color="#E5C46B" />
            <Typography
              sx={{
                fontSize: 10,
                fontWeight: 800,
                color: "#E5C46B",
                letterSpacing: 1,
              }}
            >
              EXECUTIVE OVERVIEW
            </Typography>
          </Box>

          <Typography
            component="h1"
            sx={{
              fontSize: { xs: 25, sm: 31, md: 37 },
              lineHeight: 1.2,
              fontWeight: 850,
              letterSpacing: "-1px",
              color: "#FFFFFF",
            }}
          >
            Welcome to your
            <Box component="span" sx={{ color: "#E5C46B" }}>
              {" "}business command center.
            </Box>
          </Typography>

          <Typography
            sx={{
              mt: 1.5,
              maxWidth: 510,
              fontSize: 13,
              lineHeight: 1.8,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            A complete view of your furniture rental business.
            Track performance, monitor orders and keep your store moving.
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 1.5,
              mt: 2.8,
            }}
          >
            <Button
              endIcon={<FiArrowUpRight size={15} />}
              sx={{
                px: 2.2,
                py: 1.1,
                borderRadius: "10px",
                bgcolor: "#DDBE70",
                color: "#17243D",
                fontSize: 11,
                fontWeight: 850,
                textTransform: "none",
                "&:hover": {
                  bgcolor: "#EBD28F",
                  transform: "translateY(-2px)",
                },
              }}
            >
              Business overview
            </Button>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.8,
              }}
            >
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  bgcolor: "#65C49A",
                  boxShadow: "0 0 10px rgba(101,196,154,0.6)",
                }}
              />
              <Typography
                sx={{
                  fontSize: 10,
                  color: "rgba(255,255,255,0.65)",
                  fontWeight: 650,
                }}
              >
                Store overview
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Floating performance card */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            display: { xs: "none", md: "block" },
            width: 220,
            flexShrink: 0,
            p: 2.3,
            borderRadius: "17px",
            border: "1px solid rgba(221,190,112,0.28)",
            bgcolor: "rgba(10,20,36,0.48)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
          }}
        >
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography
              sx={{ fontSize: 10, color: "#AEB8C7", fontWeight: 650 }}
            >
              STORE PERFORMANCE
            </Typography>
            <FiPackage color="#E5C46B" size={18} />
          </Box>

          <Typography
            sx={{
              mt: 2,
              color: "#FFFFFF",
              fontSize: 25,
              fontWeight: 850,
            }}
          >
            Excellent
          </Typography>

          <Box
            display="flex"
            alignItems="center"
            gap={0.6}
            mt={0.7}
          >
            <FiTrendingUp color="#65C49A" size={14} />
            <Typography
              sx={{
                color: "#65C49A",
                fontSize: 11,
                fontWeight: 750,
              }}
            >
              Business is growing
            </Typography>
          </Box>

          <Box
            sx={{
              mt: 2,
              height: 5,
              borderRadius: 5,
              bgcolor: "rgba(255,255,255,0.12)",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                width: "82%",
                height: "100%",
                borderRadius: 5,
                bgcolor: "#DDBE70",
              }}
            />
          </Box>

          <Typography
            sx={{
              mt: 0.8,
              fontSize: 9,
              color: "rgba(255,255,255,0.45)",
            }}
          >
            Your store activity snapshot
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardHeader;
