
import { Box, Paper, Stack, Typography } from "@mui/material";

import { useAppSelector } from "../../../hooks/useRedux";

const ContactStats = () => {
  const { messages, total } = useAppSelector(
    (state) => state.contact
  );

  const unread = messages.filter(
    (message) => message.status === "Unread"
  ).length;

  const read = messages.filter(
    (message) => message.status === "Read"
  ).length;

  const stats = [
    {
      title: "Total Messages",
      value: total,
      description: "Total customer enquiries",
      accent: "#B18C43",
      background: "#FBF7EC",
      tag: "ALL",
    },
    {
      title: "Unread Messages",
      value: unread,
      description: "Unread on current page",
      accent: "#D58B35",
      background: "#FFF7ED",
      tag: "PENDING",
    },
    {
      title: "Read Messages",
      value: read,
      description: "Read on current page",
      accent: "#39856A",
      background: "#EFF8F3",
      tag: "REVIEWED",
    },
  ];

  return (
    <Box
      display="grid"
      gridTemplateColumns={{
        xs: "1fr",
        sm: "repeat(2, 1fr)",
        lg: "repeat(3, 1fr)",
      }}
      gap={2.5}
      mb={4}
    >
      {stats.map((item) => (
        <Paper
          key={item.title}
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 3 },
            borderRadius: "18px",
            border: "1px solid #E9E6DE",
            background: "#FFFFFF",
            position: "relative",
            overflow: "hidden",
            transition: "all 0.25s ease",

            "&:hover": {
              transform: "translateY(-4px)",
              boxShadow: "0 12px 28px rgba(23,36,61,0.07)",
              borderColor: item.accent,
            },
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: 3,
              bgcolor: item.accent,
            }}
          />

          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="flex-start"
          >
            <Box>
              <Typography
                sx={{
                  color: "#737B89",
                  fontSize: 12,
                  fontWeight: 700,
                  mb: 1.5,
                }}
              >
                {item.title}
              </Typography>

              <Typography
                sx={{
                  color: "#17243D",
                  fontSize: { xs: 30, sm: 34 },
                  fontWeight: 800,
                  letterSpacing: "-1.2px",
                  lineHeight: 1.2,
                }}
              >
                {item.value}
              </Typography>

              <Typography
                sx={{
                  color: "#9299A5",
                  fontSize: 11,
                  mt: 1.2,
                }}
              >
                {item.description}
              </Typography>
            </Box>

            <Box
              sx={{
                px: 1.2,
                py: 0.7,
                borderRadius: "7px",
                bgcolor: item.background,
                color: item.accent,
                fontSize: 9,
                fontWeight: 800,
                letterSpacing: 0.8,
              }}
            >
              {item.tag}
            </Box>
          </Stack>
        </Paper>
      ))}
    </Box>
  );
};

export default ContactStats;
