
import { Box, LinearProgress, Typography } from "@mui/material";
import { FiBox, FiArrowUpRight } from "react-icons/fi";

const rentalData = [
  { category: "Sofas", rented: 78, color: "#17243D" },
  { category: "Beds", rented: 64, color: "#3D5C88" },
  { category: "Tables", rented: 52, color: "#DDBE70" },
  { category: "Chairs", rented: 38, color: "#B08D3B" },
];

const RentalSummary = () => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        p: 2.5,
        bgcolor: "#FFFFFF",
        border: "1px solid #ECEEF2",
        borderRadius: "18px",
        boxShadow: "0 4px 20px rgba(23,36,61,0.035)",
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
            width: 46,
            height: 46,
            flexShrink: 0,
            borderRadius: "14px",
            bgcolor: "#FFF3D9",
            color: "#B58B39",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FiBox size={21} />
        </Box>

        <Box>
          <Typography
            component="h2"
            sx={{
              fontSize: 17,
              fontWeight: 800,
              color: "#17243D",
            }}
          >
            Rental Summary
          </Typography>

          <Typography
            component="p"
            sx={{
              mt: 0.5,
              fontSize: 12,
              color: "#9299A6",
            }}
          >
            Furniture category performance
          </Typography>
        </Box>
      </Box>

      {/* Category Progress */}
      {rentalData.map((item, index) => (
        <Box
          key={item.category}
          sx={{
            mb: index === rentalData.length - 1 ? 0 : 3,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 1.2,
            }}
          >
            <Typography
              component="span"
              sx={{
                fontSize: 13,
                fontWeight: 700,
                color: "#17243D",
              }}
            >
              {item.category}
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.4,
              }}
            >
              <Typography
                component="span"
                sx={{
                  fontSize: 13,
                  fontWeight: 800,
                  color: "#17243D",
                }}
              >
                {item.rented}%
              </Typography>

              <FiArrowUpRight size={13} color="#B58B39" />
            </Box>
          </Box>

          <LinearProgress
            variant="determinate"
            value={item.rented}
            sx={{
              height: 9,
              borderRadius: 10,
              bgcolor: "#F0F1F5",
              "& .MuiLinearProgress-bar": {
                bgcolor: item.color,
                borderRadius: 10,
              },
            }}
          />
        </Box>
      ))}

      {/* Footer */}
      <Box
        sx={{
          mt: 3.5,
          p: 1.5,
          bgcolor: "#F8F6F0",
          borderRadius: "12px",
          border: "1px solid #F0E9D9",
        }}
      >
        <Typography
          sx={{
            fontSize: 11,
            color: "#8B7545",
            fontWeight: 600,
          }}
        >
          Popular category
        </Typography>

        <Typography
          sx={{
            mt: 0.5,
            fontSize: 15,
            color: "#17243D",
            fontWeight: 800,
          }}
        >
          Sofas
        </Typography>
      </Box>
    </Box>
  );
};

export default RentalSummary;
