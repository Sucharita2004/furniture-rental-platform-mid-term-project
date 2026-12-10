
import { Box, LinearProgress, Typography } from "@mui/material";
import {
  FiBox,
  FiArrowUpRight,
  FiTrendingUp,
  FiAward,
} from "react-icons/fi";

const rentalData = [
  { category: "Sofas", rented: 78, color: "#17243D", rank: "01" },
  { category: "Beds", rented: 64, color: "#5576B5", rank: "02" },
  { category: "Tables", rented: 52, color: "#DDBE70", rank: "03" },
  { category: "Chairs", rented: 38, color: "#B08D3B", rank: "04" },
];

const RentalSummary = () => {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: "100%",
        minWidth: 0,
        p: { xs: 2.2, sm: 2.5 },
        bgcolor: "#FFFFFF",
        border: "1px solid #EAE7DE",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 8px 25px rgba(23,36,61,0.035)",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          mb: 3.5,
        }}
      >
        <Box
          sx={{
            width: 45,
            height: 45,
            flexShrink: 0,
            borderRadius: "14px",
            bgcolor: "#17243D",
            color: "#E5C46B",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 5px 12px rgba(23,36,61,0.13)",
          }}
        >
          <FiBox size={20} />
        </Box>

        <Box>
          <Typography
            component="h2"
            sx={{
              fontSize: 16,
              fontWeight: 850,
              color: "#17243D",
            }}
          >
            Rental Summary
          </Typography>

          <Typography
            sx={{
              mt: 0.4,
              fontSize: 11,
              color: "#9299A6",
            }}
          >
            Furniture category performance
          </Typography>
        </Box>
      </Box>

      {/* Summary Label */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2.5,
          pb: 1.3,
          borderBottom: "1px solid #F0EFEA",
        }}
      >
        <Typography
          sx={{
            fontSize: 10,
            color: "#9299A6",
            fontWeight: 800,
            letterSpacing: 0.8,
          }}
        >
          CATEGORY
        </Typography>

        <Typography
          sx={{
            fontSize: 10,
            color: "#9299A6",
            fontWeight: 800,
            letterSpacing: 0.8,
          }}
        >
          RENTAL ACTIVITY
        </Typography>
      </Box>

      {/* Category Progress */}
      {rentalData.map((item, index) => (
        <Box
          key={item.category}
          sx={{
            mb: index === rentalData.length - 1 ? 0 : 2.8,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 1,
              gap: 1,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Typography
                sx={{
                  fontSize: 9,
                  color: "#B2B6BF",
                  fontWeight: 850,
                }}
              >
                {item.rank}
              </Typography>

              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 750,
                  color: "#17243D",
                }}
              >
                {item.category}
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.4,
              }}
            >
              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 850,
                  color: "#17243D",
                }}
              >
                {item.rented}%
              </Typography>

              <FiArrowUpRight size={12} color="#A47B2E" />
            </Box>
          </Box>

          <LinearProgress
            variant="determinate"
            value={item.rented}
            sx={{
              height: 8,
              borderRadius: 10,
              bgcolor: "#F0F1F2",
              "& .MuiLinearProgress-bar": {
                bgcolor: item.color,
                borderRadius: 10,
                transition: "transform 0.6s ease",
              },
            }}
          />
        </Box>
      ))}

      {/* Popular Category Highlight */}
      <Box
        sx={{
          position: "relative",
          mt: 3.5,
          p: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          overflow: "hidden",
          borderRadius: "14px",
          bgcolor: "#17243D",
          background:
            "linear-gradient(110deg, #17243D 0%, #2A405F 100%)",
          "&::after": {
            content: '""',
            position: "absolute",
            width: 85,
            height: 85,
            border: "1px solid rgba(221,190,112,0.25)",
            borderRadius: "50%",
            right: -30,
            bottom: -45,
          },
        }}
      >
        <Box sx={{ position: "relative", zIndex: 1 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.6,
              color: "#E5C46B",
            }}
          >
            <FiAward size={12} />
            <Typography
              sx={{
                fontSize: 9,
                fontWeight: 850,
                letterSpacing: 0.8,
              }}
            >
              TOP CATEGORY
            </Typography>
          </Box>

          <Typography
            sx={{
              mt: 0.7,
              color: "#FFFFFF",
              fontSize: 17,
              fontWeight: 850,
            }}
          >
            Sofas
          </Typography>

          <Typography
            sx={{
              mt: 0.3,
              color: "rgba(255,255,255,0.55)",
              fontSize: 10,
            }}
          >
            Leading rental category
          </Typography>
        </Box>

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            width: 48,
            height: 48,
            display: "grid",
            placeItems: "center",
            borderRadius: "14px",
            bgcolor: "rgba(221,190,112,0.13)",
            color: "#E5C46B",
            border: "1px solid rgba(221,190,112,0.25)",
          }}
        >
          <FiTrendingUp size={22} />
        </Box>
      </Box>
    </Box>
  );
};

export default RentalSummary;
