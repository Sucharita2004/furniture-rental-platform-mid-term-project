import { Box, Stack, Typography } from "@mui/material";
import { FiCalendar, FiPackage } from "react-icons/fi";

const SERIF_FONT = '"Playfair Display", "Cormorant Garamond", Georgia, serif';
const SANS_FONT = '"Plus Jakarta Sans", "Inter", sans-serif';

const OrdersHeader = () => {
  const formattedDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <Box
      sx={{
        fontFamily: SANS_FONT,
        p: { xs: 2.25, sm: 3.25 },
        borderRadius: "18px",
        background:
          "linear-gradient(125deg, #132038 0%, #1C3154 55%, #25416E 100%)",
        border: "1px solid #2D4A7A",
        borderBottom: "3px solid #E5B567",
        boxShadow: "0 8px 24px -6px rgba(19, 32, 56, 0.22)",
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2.25}
      >
        {/* Left: Light Editorial Typography on Deep Blue */}
        <Box>
          <Stack direction="row" alignItems="center" spacing={1.1}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: "9px",
                bgcolor: "rgba(229, 181, 103, 0.16)",
                border: "1px solid rgba(229, 181, 103, 0.35)",
                color: "#E5B567",
                display: "grid",
                placeItems: "center",
              }}
            >
              <FiPackage size={16} />
            </Box>

            <Typography
              sx={{
                fontFamily: SANS_FONT,
                color: "#E5B567",
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              FurniRent • Admin Console
            </Typography>
          </Stack>

          <Typography
            component="h1"
            sx={{
              fontFamily: SERIF_FONT,
              mt: 1.35,
              color: "#FFFFFF",
              fontSize: { xs: "1.6rem", sm: "1.95rem", md: "2.15rem" },
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.015em",
            }}
          >
            Order Management
          </Typography>

          <Typography
            sx={{
              fontFamily: SANS_FONT,
              color: "#CBD5E1",
              fontSize: "0.82rem",
              fontWeight: 500,
              mt: 0.65,
            }}
          >
            Track customer bookings, monitor rental schedules, and inspect order
            fulfillment.
          </Typography>
        </Box>

        {/* Right: Crisp Frosted Date Pill */}
        <Stack
          direction="row"
          alignItems="center"
          spacing={1.25}
          sx={{
            px: 1.75,
            py: 1.1,
            bgcolor: "rgba(255, 255, 255, 0.08)",
            border: "1px solid rgba(255, 255, 255, 0.18)",
            borderRadius: "12px",
            backdropFilter: "blur(6px)",
            alignSelf: { xs: "flex-start", sm: "center" },
          }}
        >
          <Box
            sx={{
              width: 30,
              height: 30,
              borderRadius: "8px",
              bgcolor: "rgba(229, 181, 103, 0.18)",
              color: "#E5B567",
              border: "1px solid rgba(229, 181, 103, 0.32)",
              display: "grid",
              placeItems: "center",
            }}
          >
            <FiCalendar size={14} />
          </Box>

          <Box>
            <Typography
              sx={{
                fontFamily: SANS_FONT,
                fontSize: "0.64rem",
                fontWeight: 700,
                color: "#94A3B8",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                lineHeight: 1,
              }}
            >
              Current Date
            </Typography>
            <Typography
              sx={{
                fontFamily: SANS_FONT,
                color: "#FFFFFF",
                fontSize: "0.8rem",
                fontWeight: 700,
                mt: 0.35,
              }}
            >
              {formattedDate}
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </Box>
  );
};

export default OrdersHeader;