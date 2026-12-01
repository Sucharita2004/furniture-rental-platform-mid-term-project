import { Box, Button, Typography } from "@mui/material";
import {
  FiMessageSquare,
  FiStar,
  FiArrowUpRight,
  FiCheckCircle,
} from "react-icons/fi";

const ReviewsHeader = () => {
  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        mb: 3,
        p: { xs: 2.5, sm: 3.5, md: 4 },
        borderRadius: "24px",
        background:
          "linear-gradient(125deg, #17243D 0%, #263B5B 60%, #344D70 100%)",
        color: "#FFFFFF",
        boxShadow: "0 12px 30px rgba(23,36,61,0.12)",
        "&::before": {
          content: '""',
          position: "absolute",
          width: 240,
          height: 240,
          border: "1px solid rgba(221,190,112,0.2)",
          borderRadius: "50%",
          right: -65,
          top: -135,
        },
        "&::after": {
          content: '""',
          position: "absolute",
          width: 170,
          height: 170,
          border: "1px solid rgba(255,255,255,0.09)",
          borderRadius: "50%",
          right: 45,
          bottom: -125,
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
          gap: 3,
        }}
      >
        <Box sx={{ maxWidth: 520 }}>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              mb: 2,
              px: 1.4,
              py: 0.8,
              borderRadius: "30px",
              bgcolor: "rgba(221,190,112,0.12)",
              border: "1px solid rgba(221,190,112,0.3)",
              color: "#E8CE88",
            }}
          >
            <FiStar size={13} fill="currentColor" />
            <Typography
              component="span"
              sx={{
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}
            >
              Customer Experience
            </Typography>
          </Box>

          <Typography
            component="h1"
            sx={{
              fontSize: { xs: 27, sm: 34, md: 38 },
              fontWeight: 800,
              letterSpacing: "-1.2px",
              lineHeight: 1.2,
            }}
          >
            Reviews &{" "}
            <Box component="span" sx={{ color: "#DDBE70" }}>
              Feedback
            </Box>
          </Typography>

          <Typography
            component="p"
            sx={{
              mt: 1.5,
              maxWidth: 440,
              fontSize: 13,
              lineHeight: 1.9,
              color: "#D0D8E5",
            }}
          >
            Every review tells a story. Manage customer feedback, celebrate
            great experiences, and build trust in your furniture rental
            service.
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
              mt: 2.5,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
              <FiCheckCircle color="#DDBE70" size={15} />
              <Typography
                component="span"
                sx={{ fontSize: 11, color: "#E1E7EF" }}
              >
                Feedback management
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
              <FiMessageSquare color="#DDBE70" size={15} />
              <Typography
                component="span"
                sx={{ fontSize: 11, color: "#E1E7EF" }}
              >
                Customer insights
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            flexShrink: 0,
            width: { xs: "100%", md: 190 },
            p: 2.5,
            borderRadius: "18px",
            bgcolor: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.12)",
            backdropFilter: "blur(8px)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 2,
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "13px",
                bgcolor: "rgba(221,190,112,0.16)",
                color: "#E8CE88",
                fontSize: 20,
              }}
            >
              <FiMessageSquare />
            </Box>

            <FiArrowUpRight color="#DDBE70" size={19} />
          </Box>

          <Typography
            component="p"
            sx={{ fontSize: 12, color: "#C7D1DF" }}
          >
            Your community
          </Typography>

          <Typography
            component="p"
            sx={{
              mt: 0.5,
              fontSize: 19,
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            Voices Matter
          </Typography>

          <Typography
            component="p"
            sx={{ mt: 0.8, fontSize: 10, lineHeight: 1.7, color: "#B8C4D5" }}
          >
            Great service starts with listening to your customers.
          </Typography>

          <Button
            onClick={() => {
              document
                .getElementById("customer-reviews")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            endIcon={<FiArrowUpRight />}
            sx={{
              mt: 2,
              width: "100%",
              justifyContent: "space-between",
              px: 1.5,
              py: 1,
              borderRadius: "10px",
              bgcolor: "#DDBE70",
              color: "#17243D",
              fontSize: 11,
              fontWeight: 800,
              "&:hover": { bgcolor: "#E8CE88" },
            }}
          >
            Explore Reviews
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ReviewsHeader;
