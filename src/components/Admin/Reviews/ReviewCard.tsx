import {
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  Rating,
  Typography,
} from "@mui/material";
import {
  FiCheck,
  FiClock,
  FiThumbsUp,
  FiArrowUpRight,
} from "react-icons/fi";

export interface AdminReview {
  id: number;
  customer: string;
  furniture: string;
  rating: number;
  comment: string;
  date: string;
  status: "Published" | "Pending";
}

interface ReviewCardProps {
  review: AdminReview;
}

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const ReviewCard = ({ review }: ReviewCardProps) => {
  const isPublished = review.status === "Published";

  const avatarColors = [
    ["#E6EDFF", "#35558A"],
    ["#F9E9D4", "#98612B"],
    ["#E0F3E9", "#28765B"],
    ["#F3E5F8", "#825095"],
  ];

  const [avatarBg, avatarColor] =
    avatarColors[(review.id - 1) % avatarColors.length];

  return (
    <Box
      sx={{
        position: "relative",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        p: { xs: 2, sm: 2.5 },
        bgcolor: "#FFFFFF",
        border: "1px solid #E8EBF1",
        borderRadius: "20px",
        overflow: "hidden",
        transition:
          "transform .25s ease, box-shadow .25s ease, border-color .25s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          borderColor: "#DDBE70",
          boxShadow: "0 16px 36px rgba(23,36,61,0.09)",
        },
        "&::before": {
          content: '""',
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: 3,
          bgcolor: isPublished ? "#DDBE70" : "#8A9AB5",
        },
      }}
    >
      {/* TOP ROW */}
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 1.5,
          mt: 0.5,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
          <Avatar
            sx={{
              width: 46,
              height: 46,
              bgcolor: avatarBg,
              color: avatarColor,
              fontWeight: 800,
              fontSize: 14,
              border: "3px solid #FFFFFF",
              boxShadow: "0 0 0 1px #E7EAF0",
            }}
          >
            {getInitials(review.customer)}
          </Avatar>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              component="h3"
              sx={{
                color: "#17243D",
                fontSize: 14,
                fontWeight: 800,
                lineHeight: 1.5,
                overflowWrap: "anywhere",
              }}
            >
              {review.customer}
            </Typography>

            <Typography
              component="p"
              sx={{ mt: 0.3, color: "#8A93A3", fontSize: 11 }}
            >
              Customer review
            </Typography>
          </Box>
        </Box>

        <Chip
          icon={
            isPublished ? (
              <FiCheck size={12} />
            ) : (
              <FiClock size={12} />
            )
          }
          label={review.status}
          size="small"
          sx={{
            height: 27,
            flexShrink: 0,
            bgcolor: isPublished ? "#E8F6EE" : "#FFF2DF",
            color: isPublished ? "#277653" : "#A86B20",
            fontSize: 10,
            fontWeight: 800,
            borderRadius: "8px",
            "& .MuiChip-icon": {
              color: "inherit",
              ml: 0.8,
            },
            "& .MuiChip-label": {
              px: 1,
            },
          }}
        />
      </Box>

      {/* RATING AND DATE */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1,
          mt: 2.5,
          p: 1.5,
          borderRadius: "12px",
          bgcolor: "#FAF8F2",
          border: "1px solid #F1EBDD",
        }}
      >
        <Box>
          <Rating
            value={review.rating}
            readOnly
            size="small"
            sx={{
              color: "#C69B3C",
              fontSize: 18,
            }}
          />

          <Typography
            component="p"
            sx={{
              mt: 0.3,
              color: "#8B7955",
              fontSize: 10,
              fontWeight: 700,
            }}
          >
            {review.rating}.0 out of 5
          </Typography>
        </Box>

        <Typography
          component="span"
          sx={{ color: "#8A93A3", fontSize: 10, fontWeight: 600 }}
        >
          {review.date}
        </Typography>
      </Box>

      {/* FURNITURE TAG */}
      <Box sx={{ mt: 2 }}>
        <Chip
          label={review.furniture}
          size="small"
          sx={{
            maxWidth: "100%",
            height: 27,
            bgcolor: "#EDF1F8",
            color: "#344D70",
            fontSize: 10,
            fontWeight: 800,
            borderRadius: "8px",
            "& .MuiChip-label": {
              overflow: "hidden",
              textOverflow: "ellipsis",
            },
          }}
        />
      </Box>

      {/* REVIEW TEXT */}
      <Box
        sx={{
          position: "relative",
          flexGrow: 1,
          mt: 1.5,
          pl: 1.8,
          py: 0.5,
          borderLeft: "2px solid #DDBE70",
        }}
      >
        <Typography
          component="span"
          sx={{
            position: "absolute",
            top: -12,
            right: 0,
            color: "#F0E5C8",
            fontFamily: "Georgia, serif",
            fontSize: 46,
            lineHeight: 1,
            fontWeight: 800,
          }}
        >
          ”
        </Typography>

        <Typography
          component="p"
          sx={{
            position: "relative",
            zIndex: 1,
            color: "#515D71",
            fontSize: 12,
            lineHeight: 1.9,
            overflowWrap: "anywhere",
          }}
        >
          {review.comment}
        </Typography>
      </Box>

      <Divider sx={{ my: 2, borderColor: "#EEF0F4" }} />

      {/* FOOTER */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          flexWrap: "wrap",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
          <Box
            sx={{
              width: 30,
              height: 30,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "#F0F3F8",
              color: "#65748D",
              borderRadius: "9px",
            }}
          >
            <FiThumbsUp size={14} />
          </Box>

          <Typography
            component="span"
            sx={{ color: "#7B8495", fontSize: 10, fontWeight: 600 }}
          >
            Customer feedback
          </Typography>
        </Box>

        <Button
          onClick={() => {
            if (review.status === "Pending") {
              alert(`Approve review from ${review.customer}`);
            } else {
              alert(`Opening review from ${review.customer}`);
            }
          }}
          endIcon={
            isPublished ? (
              <FiArrowUpRight size={14} />
            ) : (
              <FiCheck size={14} />
            )
          }
          sx={{
            px: 1.5,
            py: 0.8,
            minWidth: 0,
            borderRadius: "9px",
            bgcolor: isPublished ? "#F0F3F8" : "#17243D",
            color: isPublished ? "#344D70" : "#FFFFFF",
            fontSize: 10,
            fontWeight: 800,
            "&:hover": {
              bgcolor: isPublished ? "#E3E9F2" : "#263B5B",
            },
          }}
        >
          {isPublished ? "View Review" : "Approve Review"}
        </Button>
      </Box>
    </Box>
  );
};

export default ReviewCard;
