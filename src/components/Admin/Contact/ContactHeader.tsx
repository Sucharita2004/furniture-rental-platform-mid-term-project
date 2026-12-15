
import {
  Box,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  setContactSearch,
  setContactStatusFilter,
} from "../../../store/slice/user/contact.slice";

const ContactHeader = () => {
  const dispatch = useAppDispatch();

  const { searchTerm, statusFilter } = useAppSelector(
    (state) => state.contact
  );

  return (
    <Box
      sx={{
        mb: 4,
        p: { xs: 2.5, sm: 3.5, md: 4 },
        borderRadius: "22px",
        background:
          "linear-gradient(120deg, #17243D 0%, #263957 65%, #354763 100%)",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 12px 35px rgba(23,36,61,0.12)",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          width: 220,
          height: 220,
          borderRadius: "50%",
          border: "1px solid rgba(221,190,112,0.16)",
          right: -65,
          top: -115,
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 160,
          height: 160,
          borderRadius: "50%",
          border: "1px solid rgba(221,190,112,0.12)",
          right: 55,
          bottom: -115,
          pointerEvents: "none",
        }}
      />

      <Stack
        direction={{ xs: "column", lg: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "stretch", lg: "center" }}
        spacing={3}
        position="relative"
        zIndex={1}
      >
        <Box>
          <Typography
            sx={{
              color: "#DDBE70",
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: 2.5,
              mb: 1.5,
            }}
          >
            CUSTOMER RELATIONS / INBOX
          </Typography>

          <Typography
            sx={{
              color: "#FFFFFF",
              fontSize: { xs: 25, sm: 31, md: 35 },
              fontWeight: 800,
              letterSpacing: "-1.2px",
              lineHeight: 1.2,
            }}
          >
            Contact Messages
          </Typography>

          <Typography
            sx={{
              color: "#C3CCDA",
              fontSize: 13,
              mt: 1.2,
              maxWidth: 400,
              lineHeight: 1.7,
            }}
          >
            Stay connected with your customers. Review enquiries,
            manage conversations and never miss an important message.
          </Typography>

          <Box
            sx={{
              width: 48,
              height: 3,
              borderRadius: 5,
              bgcolor: "#DDBE70",
              mt: 2.5,
            }}
          />
        </Box>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{
            width: { xs: "100%", lg: "auto" },
            minWidth: { lg: 430 },
          }}
        >
          <TextField
            fullWidth
            size="small"
            placeholder="Search name, email or subject..."
            value={searchTerm}
            onChange={(event) =>
              dispatch(setContactSearch(event.target.value))
            }
            sx={{
              "& .MuiOutlinedInput-root": {
                minHeight: 46,
                borderRadius: "11px",
                bgcolor: "#FFFFFF",
                fontSize: 12.5,

                "& fieldset": {
                  borderColor: "transparent",
                },

                "&:hover fieldset": {
                  borderColor: "#DDBE70",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "#DDBE70",
                  borderWidth: 1.5,
                },
              },

              "& input": {
                color: "#17243D",
                py: 1.4,
              },

              "& input::placeholder": {
                color: "#929AAA",
                opacity: 1,
              },
            }}
          />

          <TextField
            select
            size="small"
            value={statusFilter}
            onChange={(event) =>
              dispatch(
                setContactStatusFilter(
                  event.target.value as "All" | "Read" | "Unread"
                )
              )
            }
            sx={{
              minWidth: { xs: "100%", sm: 155 },

              "& .MuiOutlinedInput-root": {
                minHeight: 46,
                borderRadius: "11px",
                bgcolor: "#FFFFFF",
                fontSize: 12.5,

                "& fieldset": {
                  borderColor: "transparent",
                },

                "&:hover fieldset": {
                  borderColor: "#DDBE70",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "#DDBE70",
                },
              },

              "& .MuiSelect-select": {
                color: "#17243D",
                fontWeight: 600,
              },
            }}
          >
            <MenuItem value="All">All Messages</MenuItem>
            <MenuItem value="Unread">Unread</MenuItem>
            <MenuItem value="Read">Read</MenuItem>
          </TextField>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ContactHeader;
