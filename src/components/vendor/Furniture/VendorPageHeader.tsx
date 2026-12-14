
import { Box, Button, Typography } from "@mui/material";

import {
  FiPlus,
  FiArrowUpRight,
  FiGrid,
} from "react-icons/fi";

import { useAppDispatch } from "../../../hooks/useRedux";

import {
  openAddFurnitureDialog,
} from "../../../store/slice/vendor/vendorFurniture.slice";

interface VendorPageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  actionLabel?: string;
}

const VendorPageHeader = ({
  eyebrow,
  title,
  description,
  actionLabel,
}: VendorPageHeaderProps) => {
  const dispatch = useAppDispatch();

  const handleAddFurniture = () => {
    dispatch(openAddFurnitureDialog());
  };

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        display: "flex",
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", md: "center" },
        flexDirection: { xs: "column", md: "row" },
        gap: { xs: 2, sm: 3 },
        p: { xs: 2, sm: 3, md: 3.5 },
        borderRadius: { xs: 2.5, sm: 3, md: 4 },
        background:
          "linear-gradient(115deg, #17243D 0%, #223653 65%, #304765 100%)",
        boxShadow: "0 16px 35px rgba(23,36,61,0.13)",
        "&::before": {
          content: '""',
          position: "absolute",
          width: { xs: 180, sm: 250 },
          height: { xs: 180, sm: 250 },
          borderRadius: "50%",
          border: "1px solid rgba(221,190,112,0.18)",
          right: { xs: -100, md: 90 },
          top: { xs: -110, md: -150 },
        },
        "&::after": {
          content: '""',
          position: "absolute",
          width: { xs: 130, sm: 180 },
          height: { xs: 130, sm: 180 },
          borderRadius: "50%",
          backgroundColor: "rgba(221,190,112,0.055)",
          right: { xs: -65, md: 135 },
          bottom: { xs: -90, md: -120 },
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          maxWidth: 650,
          width: "100%",
          minWidth: 0,
        }}
      >
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1,
            mb: { xs: 1.2, sm: 1.5 },
            px: 1.3,
            py: 0.7,
            borderRadius: 5,
            color: "#E5C46B",
            backgroundColor: "rgba(229,196,107,0.12)",
            border: "1px solid rgba(229,196,107,0.2)",
            maxWidth: "100%",
          }}
        >
          <FiGrid size={12} />

          <Typography
            component="span"
            fontSize={{ xs: 9, sm: 10 }}
            fontWeight={800}
            letterSpacing={{ xs: 1.2, sm: 1.8 }}
          >
            {eyebrow}
          </Typography>
        </Box>

        <Typography
          sx={{
            fontSize: {
              xs: 23,
              sm: 30,
              md: 38,
            },
            lineHeight: 1.15,
            fontWeight: 850,
            letterSpacing: { xs: -0.4, sm: -0.8 },
            color: "#FFFFFF",
            overflowWrap: "anywhere",
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            mt: 1,
            maxWidth: 540,
            fontSize: { xs: 11, sm: 12, md: 13 },
            lineHeight: 1.8,
            color: "rgba(255,255,255,0.68)",
          }}
        >
          {description}
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mt: { xs: 1.7, sm: 2.2 },
          }}
        >
          <Box
            sx={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              backgroundColor: "#DDBE70",
              boxShadow: "0 0 0 4px rgba(221,190,112,0.12)",
              flexShrink: 0,
            }}
          />

          <Typography
            fontSize={{ xs: 10, sm: 11 }}
            fontWeight={600}
            color="rgba(255,255,255,0.7)"
          >
            Your furniture management space
          </Typography>
        </Box>
      </Box>

      {actionLabel && (
        <Button
          variant="contained"
          onClick={handleAddFurniture}
          startIcon={<FiPlus size={17} />}
          endIcon={<FiArrowUpRight size={15} />}
          sx={{
            position: "relative",
            zIndex: 1,
            flexShrink: 0,
            width: { xs: "100%", md: "auto" },
            px: { xs: 2, sm: 2.4 },
            py: { xs: 1.2, sm: 1.35 },
            borderRadius: 2,
            color: "#17243D",
            backgroundColor: "#DDBE70",
            textTransform: "none",
            fontSize: { xs: 12, sm: 13 },
            fontWeight: 800,
            boxShadow: "0 8px 20px rgba(0,0,0,0.14)",
            "&:hover": {
              backgroundColor: "#EACD83",
              transform: "translateY(-2px)",
              boxShadow: "0 11px 24px rgba(0,0,0,0.18)",
            },
            transition: "all 0.2s ease",
          }}
        >
          {actionLabel}
        </Button>
      )}
    </Box>
  );
};

export default VendorPageHeader;
