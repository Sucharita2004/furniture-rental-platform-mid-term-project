
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  clearSelectedContact,
  updateContactStatusThunk,
} from "../../../store/slice/user/contact.slice";

import { toast } from "sonner";

const ContactDetailsDialog = () => {
  const dispatch = useAppDispatch();

  const { selectedMessage, isUpdating } = useAppSelector(
    (state) => state.contact
  );

  if (!selectedMessage) return null;

  const handleStatusChange = async () => {
    try {
      const nextStatus =
        selectedMessage.status === "Read" ? "Unread" : "Read";

      await dispatch(
        updateContactStatusThunk({
          id: selectedMessage.$id,
          status: nextStatus,
        })
      ).unwrap();

      toast.success(
        `Message marked as ${nextStatus.toLowerCase()}.`
      );
    } catch {
      toast.error("Unable to update message status.");
    }
  };

  const formatDate = (date: string) => {
    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "N/A";

    return parsed.toLocaleString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getInitials = (name: string) => {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("");
  };

  return (
    <Dialog
      open={Boolean(selectedMessage)}
      onClose={() => dispatch(clearSelectedContact())}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: {
            borderRadius: { xs: "16px", sm: "22px" },
            overflow: "hidden",
            m: { xs: 1.5, sm: 3 },
            width: "100%",
            boxShadow: "0 20px 60px rgba(23,36,61,0.18)",
          },
        },
      }}
    >
      {/* DIALOG HEADER */}
      <DialogTitle
        sx={{
          p: { xs: 2.5, sm: 3 },
          bgcolor: "#17243D",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: 150,
            height: 150,
            border: "1px solid rgba(221,190,112,0.17)",
            borderRadius: "50%",
            right: -45,
            top: -90,
          }}
        />

        <Box position="relative" zIndex={1}>
          <Typography
            sx={{
              color: "#DDBE70",
              fontSize: 9,
              fontWeight: 800,
              letterSpacing: 2,
              mb: 1,
            }}
          >
            CUSTOMER SUPPORT
          </Typography>

          <Typography
            sx={{
              color: "#FFFFFF",
              fontSize: { xs: 20, sm: 23 },
              fontWeight: 800,
              letterSpacing: "-0.5px",
            }}
          >
            Message Details
          </Typography>

          <Typography
            sx={{
              color: "#C3CCDA",
              fontSize: 11.5,
              mt: 0.7,
            }}
          >
            Review customer enquiry and message information.
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent
        sx={{
          p: { xs: 2, sm: 3 },
          bgcolor: "#FCFBF8",
        }}
      >
        <Stack spacing={2.5}>
          {/* CUSTOMER PROFILE */}
          <Box
            sx={{
              p: 2,
              border: "1px solid #ECE8DF",
              borderRadius: "15px",
              bgcolor: "#FFFFFF",
            }}
          >
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              spacing={1}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                minWidth={0}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    flexShrink: 0,
                    borderRadius: "14px",
                    bgcolor: "#F1E8D3",
                    color: "#17243D",
                    display: "grid",
                    placeItems: "center",
                    fontSize: 15,
                    fontWeight: 800,
                  }}
                >
                  {getInitials(selectedMessage.name)}
                </Box>

                <Box minWidth={0}>
                  <Typography
                    sx={{
                      color: "#17243D",
                      fontSize: 13.5,
                      fontWeight: 800,
                      overflowWrap: "anywhere",
                    }}
                  >
                    {selectedMessage.name}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#9299A5",
                      fontSize: 10.5,
                      mt: 0.4,
                      overflowWrap: "anywhere",
                    }}
                  >
                    {selectedMessage.email}
                  </Typography>
                </Box>
              </Stack>

              <Chip
                label={selectedMessage.status}
                size="small"
                sx={{
                  flexShrink: 0,
                  borderRadius: "7px",
                  fontSize: 9,
                  fontWeight: 800,
                  bgcolor:
                    selectedMessage.status === "Read"
                      ? "#EAF5EE"
                      : "#FFF3DF",
                  color:
                    selectedMessage.status === "Read"
                      ? "#39805D"
                      : "#B17A29",
                }}
              />
            </Stack>
          </Box>

          {/* MESSAGE INFORMATION */}
          <Box>
            <Typography
              sx={{
                color: "#A18A5B",
                fontSize: 9,
                fontWeight: 800,
                letterSpacing: 1.5,
                mb: 1.5,
              }}
            >
              MESSAGE INFORMATION
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "1fr 1fr",
                },
                gap: 1.5,
              }}
            >
              <Box
                sx={{
                  p: 1.8,
                  borderRadius: "12px",
                  bgcolor: "#FFFFFF",
                  border: "1px solid #ECE8DF",
                }}
              >
                <Typography
                  sx={{
                    color: "#9299A5",
                    fontSize: 10,
                    mb: 0.7,
                  }}
                >
                  Customer Name
                </Typography>

                <Typography
                  sx={{
                    color: "#17243D",
                    fontSize: 12,
                    fontWeight: 700,
                    overflowWrap: "anywhere",
                  }}
                >
                  {selectedMessage.name}
                </Typography>
              </Box>

              <Box
                sx={{
                  p: 1.8,
                  borderRadius: "12px",
                  bgcolor: "#FFFFFF",
                  border: "1px solid #ECE8DF",
                }}
              >
                <Typography
                  sx={{
                    color: "#9299A5",
                    fontSize: 10,
                    mb: 0.7,
                  }}
                >
                  Received At
                </Typography>

                <Typography
                  sx={{
                    color: "#17243D",
                    fontSize: 11.5,
                    fontWeight: 700,
                  }}
                >
                  {formatDate(selectedMessage.$createdAt)}
                </Typography>
              </Box>

              <Box
                sx={{
                  gridColumn: { xs: "auto", sm: "1 / -1" },
                  p: 1.8,
                  borderRadius: "12px",
                  bgcolor: "#FFFFFF",
                  border: "1px solid #ECE8DF",
                }}
              >
                <Typography
                  sx={{
                    color: "#9299A5",
                    fontSize: 10,
                    mb: 0.7,
                  }}
                >
                  Email Address
                </Typography>

                <Typography
                  sx={{
                    color: "#17243D",
                    fontSize: 12,
                    fontWeight: 700,
                    overflowWrap: "anywhere",
                  }}
                >
                  {selectedMessage.email}
                </Typography>
              </Box>

              <Box
                sx={{
                  gridColumn: "1 / -1",
                  p: 1.8,
                  borderRadius: "12px",
                  bgcolor: "#FFFFFF",
                  border: "1px solid #ECE8DF",
                }}
              >
                <Typography
                  sx={{
                    color: "#9299A5",
                    fontSize: 10,
                    mb: 0.7,
                  }}
                >
                  Subject
                </Typography>

                <Typography
                  sx={{
                    color: "#17243D",
                    fontSize: 12.5,
                    fontWeight: 700,
                    overflowWrap: "anywhere",
                  }}
                >
                  {selectedMessage.subject}
                </Typography>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ borderColor: "#ECE8DF" }} />

          {/* MESSAGE CONTENT */}
          <Box>
            <Typography
              sx={{
                color: "#A18A5B",
                fontSize: 9,
                fontWeight: 800,
                letterSpacing: 1.5,
                mb: 1.5,
              }}
            >
              CUSTOMER MESSAGE
            </Typography>

            <Box
              sx={{
                p: { xs: 2, sm: 2.5 },
                borderRadius: "13px",
                bgcolor: "#F3F1EA",
                borderLeft: "3px solid #B18C43",
              }}
            >
              <Typography
                sx={{
                  color: "#354052",
                  fontSize: 12.5,
                  lineHeight: 1.9,
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                }}
              >
                {selectedMessage.message}
              </Typography>
            </Box>
          </Box>
        </Stack>
      </DialogContent>

      {/* ACTIONS */}
      <DialogActions
        sx={{
          px: { xs: 2, sm: 3 },
          py: 2,
          bgcolor: "#FFFFFF",
          borderTop: "1px solid #ECE8DF",
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        <Button
          onClick={() => dispatch(clearSelectedContact())}
          sx={{
            color: "#697386",
            fontSize: 11.5,
            fontWeight: 700,
            textTransform: "none",
            borderRadius: "9px",
            px: 2,

            "&:hover": {
              bgcolor: "#F4F4F4",
            },
          }}
        >
          Close
        </Button>

        <Button
          onClick={handleStatusChange}
          disabled={isUpdating}
          variant="contained"
          sx={{
            ml: "auto",
            px: 2.5,
            py: 1.1,
            bgcolor: "#17243D",
            color: "#FFFFFF",
            fontSize: 11.5,
            fontWeight: 700,
            textTransform: "none",
            borderRadius: "9px",
            boxShadow: "none",

            "&:hover": {
              bgcolor: "#263957",
              boxShadow: "none",
            },

            "&:disabled": {
              bgcolor: "#A7AFBB",
              color: "#FFFFFF",
            },
          }}
        >
          {isUpdating
            ? "Updating..."
            : selectedMessage.status === "Read"
              ? "Mark as Unread"
              : "Mark as Read"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ContactDetailsDialog;
