import { Box, Grid, Typography } from "@mui/material";
import { FiMessageSquare, FiStar, FiCheckCircle, FiClock } from "react-icons/fi";

import ReviewsHeader from "../../components/Admin/Reviews/ReviewsHeader";
import ReviewCard, {
  type AdminReview,
} from "../../components/Admin/Reviews/ReviewCard";

const reviewsData: AdminReview[] = [
  {
    id: 1,
    customer: "Rahul Sharma",
    furniture: "Modern Sofa",
    rating: 5,
    comment:
      "Excellent sofa and very comfortable. The delivery was on time, and the furniture was in great condition.",
    date: "18 Oct 2026",
    status: "Published",
  },
  {
    id: 2,
    customer: "Priya Das",
    furniture: "Queen Bed",
    rating: 4,
    comment:
      "Good quality bed with a clean finish. The rental process was simple and convenient.",
    date: "17 Oct 2026",
    status: "Published",
  },
  {
    id: 3,
    customer: "Amit Roy",
    furniture: "Dining Table",
    rating: 3,
    comment:
      "The table looks good, but delivery was a little late. Overall, the product is satisfactory.",
    date: "16 Oct 2026",
    status: "Pending",
  },
  {
    id: 4,
    customer: "Sneha Paul",
    furniture: "Study Desk",
    rating: 5,
    comment:
      "Perfect for my home office. The desk is sturdy, spacious, and looks beautiful.",
    date: "15 Oct 2026",
    status: "Published",
  },
  {
    id: 5,
    customer: "Arjun Sen",
    furniture: "Accent Chair",
    rating: 4,
    comment:
      "Comfortable chair and a nice design. It fits perfectly in my living room.",
    date: "14 Oct 2026",
    status: "Pending",
  },
  {
    id: 6,
    customer: "Moumita Roy",
    furniture: "Bookshelf",
    rating: 5,
    comment:
      "Great storage space and excellent condition. I would recommend this rental service.",
    date: "13 Oct 2026",
    status: "Published",
  },
];

const AdminReviews = () => {
  const publishedCount = reviewsData.filter(
    (review) => review.status === "Published",
  ).length;

  const averageRating = (
    reviewsData.reduce((total, review) => total + review.rating, 0) /
    reviewsData.length
  ).toFixed(1);

  const pendingCount = reviewsData.filter(
    (review) => review.status === "Pending",
  ).length;

  const stats = [
    {
      label: "Total Reviews",
      value: reviewsData.length,
      caption: "Customer feedback",
      icon: <FiMessageSquare />,
      color: "#3D5C88",
      bg: "#EAF0FA",
    },
    {
      label: "Average Rating",
      value: `${averageRating}/5`,
      caption: "Overall satisfaction",
      icon: <FiStar />,
      color: "#B08D3B",
      bg: "#FBF3DE",
    },
    {
      label: "Published",
      value: publishedCount,
      caption: "Visible to customers",
      icon: <FiCheckCircle />,
      color: "#278568",
      bg: "#E5F5EE",
    },
    {
      label: "Pending Review",
      value: pendingCount,
      caption: "Awaiting approval",
      icon: <FiClock />,
      color: "#C17B32",
      bg: "#FFF0DF",
    },
  ];

  const ratingCounts = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviewsData.filter((review) => review.rating === rating).length,
  }));

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        m: 0,
        p: 0,
        pb: 4,
        color: "#17243D",
      }}
    >
      <ReviewsHeader />

      {/* SUMMARY CARDS */}
      <Grid container spacing={2} sx={{ mt: 1, mb: 3 }}>
        {stats.map((item, index) => (
          <Grid key={item.label} size={{ xs: 6, md: 3 }}>
            <Box
              sx={{
                position: "relative",
                height: "100%",
                minHeight: 145,
                overflow: "hidden",
                p: { xs: 2, sm: 2.5 },
                bgcolor: "#FFFFFF",
                border: "1px solid #E9ECF2",
                borderRadius: "18px",
                transition: "transform .25s ease, box-shadow .25s ease",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: "0 14px 32px rgba(23,36,61,0.09)",
                },
                "&::after": {
                  content: '""',
                  position: "absolute",
                  width: 85,
                  height: 85,
                  borderRadius: "50%",
                  right: -35,
                  bottom: -38,
                  bgcolor: item.bg,
                  opacity: 0.7,
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1,
                  mb: 2,
                }}
              >
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "13px",
                    bgcolor: item.bg,
                    color: item.color,
                    fontSize: 20,
                  }}
                >
                  {item.icon}
                </Box>

                <Typography
                  component="span"
                  sx={{
                    fontSize: 10,
                    fontWeight: 800,
                    color: "#A0A7B4",
                    letterSpacing: 1,
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </Typography>
              </Box>

              <Typography
                component="p"
                sx={{
                  color: "#788296",
                  fontSize: 12,
                  fontWeight: 600,
                  mb: 0.5,
                }}
              >
                {item.label}
              </Typography>

              <Typography
                component="p"
                sx={{
                  color: "#17243D",
                  fontSize: { xs: 22, sm: 27 },
                  lineHeight: 1.2,
                  fontWeight: 800,
                  letterSpacing: "-0.8px",
                }}
              >
                {item.value}
              </Typography>

              <Typography
                component="p"
                sx={{ color: "#9AA2B0", fontSize: 10, mt: 0.75 }}
              >
                {item.caption}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      {/* RATING OVERVIEW */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Box
            sx={{
              height: "100%",
              minHeight: 235,
              p: { xs: 2.5, sm: 3 },
              borderRadius: "20px",
              background:
                "linear-gradient(135deg, #17243D 0%, #263B5B 65%, #344D70 100%)",
              color: "#FFFFFF",
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                width: 190,
                height: 190,
                border: "1px solid rgba(255,255,255,0.09)",
                borderRadius: "50%",
                top: -100,
                right: -45,
              },
              "&::after": {
                content: '""',
                position: "absolute",
                width: 130,
                height: 130,
                border: "1px solid rgba(221,190,112,0.2)",
                borderRadius: "50%",
                bottom: -80,
                right: 40,
              },
            }}
          >
            <Typography
              component="p"
              sx={{
                color: "#DDBE70",
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}
            >
              Customer satisfaction
            </Typography>

            <Typography
              component="h2"
              sx={{
                mt: 2,
                fontSize: 42,
                fontWeight: 800,
                lineHeight: 1.1,
              }}
            >
              {averageRating}
              <Box
                component="span"
                sx={{ fontSize: 18, color: "#AAB5C6", fontWeight: 500 }}
              >
                {" "}
                / 5.0
              </Box>
            </Typography>

            <Box sx={{ display: "flex", gap: 0.5, my: 1.5, color: "#DDBE70" }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <FiStar key={star} size={19} fill="currentColor" />
              ))}
            </Box>

            <Typography
              component="p"
              sx={{
                color: "#D6DDEA",
                fontSize: 12,
                lineHeight: 1.8,
                maxWidth: 260,
              }}
            >
              Based on {reviewsData.length} customer reviews across your
              furniture rental service.
            </Typography>

            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                mt: 2,
                px: 1.5,
                py: 0.8,
                bgcolor: "rgba(255,255,255,0.09)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 2,
              }}
            >
              <FiCheckCircle color="#DDBE70" />
              <Typography component="span" sx={{ fontSize: 11, fontWeight: 600 }}>
                Feedback at a glance
              </Typography>
            </Box>
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Box
            sx={{
              height: "100%",
              minHeight: 235,
              p: { xs: 2.5, sm: 3 },
              bgcolor: "#FFFFFF",
              border: "1px solid #E9ECF2",
              borderRadius: "20px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
                mb: 2.5,
              }}
            >
              <Box>
                <Typography
                  component="h2"
                  sx={{ fontSize: 16, fontWeight: 800, color: "#17243D" }}
                >
                  Rating breakdown
                </Typography>
                <Typography
                  component="p"
                  sx={{ mt: 0.5, fontSize: 11, color: "#8992A2" }}
                >
                  See how customers rate your furniture
                </Typography>
              </Box>

              <Box
                sx={{
                  px: 1.2,
                  py: 0.7,
                  bgcolor: "#FBF3DE",
                  color: "#9A7528",
                  borderRadius: 2,
                  fontSize: 11,
                  fontWeight: 800,
                  whiteSpace: "nowrap",
                }}
              >
                {reviewsData.length} ratings
              </Box>
            </Box>

            {ratingCounts.map(({ rating, count }) => (
              <Box
                key={rating}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "35px minmax(0, 1fr) 28px",
                  alignItems: "center",
                  gap: 1.5,
                  mb: 1.5,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    color: "#B08D3B",
                  }}
                >
                  <Typography
                    component="span"
                    sx={{ fontSize: 12, color: "#465168", fontWeight: 700 }}
                  >
                    {rating}
                  </Typography>
                  <FiStar size={12} fill="currentColor" />
                </Box>

                <Box
                  sx={{
                    height: 8,
                    borderRadius: 10,
                    bgcolor: "#F0F2F6",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      width: `${(count / reviewsData.length) * 100}%`,
                      height: "100%",
                      borderRadius: 10,
                      bgcolor: rating >= 4 ? "#DDBE70" : "#8A9AB5",
                      transition: "width .3s ease",
                    }}
                  />
                </Box>

                <Typography
                  component="span"
                  sx={{
                    fontSize: 12,
                    fontWeight: 700,
                    textAlign: "right",
                    color: "#657087",
                  }}
                >
                  {count}
                </Typography>
              </Box>
            ))}
          </Box>
        </Grid>
      </Grid>

      {/* CUSTOMER FEEDBACK HEADER */}
      <Box
        sx={{
          display: "flex",
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", sm: "row" },
          gap: 1.5,
          mb: 2.5,
        }}
      >
        <Box>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: 19, sm: 22 },
              fontWeight: 800,
              color: "#17243D",
              letterSpacing: "-0.5px",
            }}
          >
            Customer Feedback
          </Typography>

          <Typography
            component="p"
            sx={{ mt: 0.5, fontSize: 12, color: "#8992A2" }}
          >
            Read what customers say about their rental experience.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1,
            px: 1.5,
            py: 1,
            bgcolor: "#FFFFFF",
            border: "1px solid #E9ECF2",
            borderRadius: 2.5,
          }}
        >
          <FiMessageSquare color="#B08D3B" size={15} />
          <Typography
            component="span"
            sx={{ fontSize: 12, fontWeight: 700, color: "#17243D" }}
          >
            {reviewsData.length} total reviews
          </Typography>
        </Box>
      </Box>

      {/* REVIEW CARDS */}
      <Grid container spacing={2.5}>
        {reviewsData.map((review) => (
          <Grid key={review.id} size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                height: "100%",
                borderRadius: "18px",
                transition: "transform .25s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                },
              }}
            >
              <ReviewCard review={review} />
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default AdminReviews;
