
import { useMemo } from "react";

import {
  Box,
  Button,
  Chip,
  CircularProgress,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from "@mui/material";

import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";

import {
  deleteContactMessageThunk,
  setContactPage,
  setContactLimit,
  setSelectedContact,
} from "../../../store/slice/user/contact.slice";

const ContactTable = () => {
  const dispatch = useAppDispatch();

  const {
    messages,
    isLoading,
    isDeleting,
    total,
    page,
    limit,
    searchTerm,
  } = useAppSelector((state) => state.contact);

  const filteredMessages = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    if (!search) return messages;

    return messages.filter((message) =>
      [
        message.name,
        message.email,
        message.subject,
        message.message,
      ].some((value) =>
        value.toLowerCase().includes(search)
      )
    );
  }, [messages, searchTerm]);

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    try {
      await dispatch(deleteContactMessageThunk(id)).unwrap();

      toast.success("Message deleted successfully.");
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Unable to delete message."
      );
    }
  };

  const formatDate = (date: string) => {
    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "N/A";

    return parsed.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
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
    <Paper
      elevation={0}
      sx={{
        border: "1px solid #E9E6DE",
        borderRadius: "20px",
        overflow: "hidden",
        background: "#FFFFFF",
        boxShadow: "0 5px 20px rgba(23,36,61,0.025)",
      }}
    >
      {/* TABLE HEADER */}
      <Box
        sx={{
          px: { xs: 2, sm: 3 },
          py: 2.5,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          borderBottom: "1px solid #F0EEE8",
        }}
      >
        <Box>
          <Typography
            sx={{
              color: "#17243D",
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: "-0.3px",
            }}
          >
            All Enquiries
          </Typography>

          <Typography
            sx={{
              color: "#9299A5",
              fontSize: 11.5,
              mt: 0.6,
            }}
          >
            Manage and review customer conversations
          </Typography>
        </Box>

        <Box
          sx={{
            px: 1.5,
            py: 0.8,
            bgcolor: "#F8F6F0",
            borderRadius: "8px",
            border: "1px solid #EEE9DC",
          }}
        >
          <Typography
            sx={{
              color: "#8B713D",
              fontSize: 10.5,
              fontWeight: 700,
            }}
          >
            {filteredMessages.length} MESSAGES
          </Typography>
        </Box>
      </Box>

      {/* TABLE */}
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 850 }}>
          <TableHead>
            <TableRow
              sx={{
                bgcolor: "#F8F7F3",

                "& th": {
                  borderBottom: "1px solid #ECE9E1",
                },
              }}
            >
              {[
                "Customer",
                "Subject & Message",
                "Received",
                "Status",
                "Actions",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{
                    py: 1.8,
                    color: "#7D8491",
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: 0.9,
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 9 }}>
                  <CircularProgress
                    size={30}
                    sx={{ color: "#B18C43" }}
                  />

                  <Typography
                    mt={2}
                    color="#9299A5"
                    fontSize={12}
                  >
                    Loading customer messages...
                  </Typography>
                </TableCell>
              </TableRow>
            ) : filteredMessages.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 9 }}>
                  <Box
                    sx={{
                      width: 58,
                      height: 58,
                      borderRadius: "18px",
                      bgcolor: "#F7F5EF",
                      display: "grid",
                      placeItems: "center",
                      mx: "auto",
                      mb: 2,
                    }}
                  >
                    <Typography
                      sx={{
                        color: "#B18C43",
                        fontSize: 24,
                        fontWeight: 800,
                      }}
                    >
                      —
                    </Typography>
                  </Box>

                  <Typography
                    fontWeight={800}
                    color="#17243D"
                    fontSize={14}
                  >
                    No messages found
                  </Typography>

                  <Typography
                    color="#9299A5"
                    fontSize={11.5}
                    mt={0.7}
                  >
                    Customer enquiries will appear here.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredMessages.map((message) => (
                <TableRow
                  key={message.$id}
                  hover
                  sx={{
                    transition: "background 0.2s ease",

                    bgcolor:
                      message.status === "Unread"
                        ? "#FFFCF6"
                        : "#FFFFFF",

                    "&:hover": {
                      bgcolor: "#F8F7F2 !important",
                    },

                    "& td": {
                      borderBottom: "1px solid #F0EEE8",
                    },

                    "&:last-child td": {
                      borderBottom: 0,
                    },
                  }}
                >
                  {/* CUSTOMER */}
                  <TableCell sx={{ py: 2.2 }}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1.5}
                      minWidth={180}
                    >
                      <Box
                        sx={{
                          width: 39,
                          height: 39,
                          flexShrink: 0,
                          borderRadius: "12px",
                          bgcolor:
                            message.status === "Unread"
                              ? "#F3E6C7"
                              : "#E9EDF3",
                          color: "#17243D",
                          display: "grid",
                          placeItems: "center",
                          fontSize: 12,
                          fontWeight: 800,
                        }}
                      >
                        {getInitials(message.name)}
                      </Box>

                      <Box minWidth={0}>
                        <Typography
                          sx={{
                            color: "#17243D",
                            fontSize: 12.5,
                            fontWeight: 800,
                            overflowWrap: "anywhere",
                          }}
                        >
                          {message.name}
                        </Typography>

                        <Typography
                          sx={{
                            color: "#9299A5",
                            fontSize: 10.5,
                            mt: 0.4,
                            overflowWrap: "anywhere",
                          }}
                        >
                          {message.email}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>

                  {/* SUBJECT */}
                  <TableCell>
                    <Box minWidth={150} maxWidth={250}>
                      <Typography
                        sx={{
                          color: "#354052",
                          fontSize: 12,
                          fontWeight: 700,
                          mb: 0.6,
                        }}
                      >
                        {message.subject}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#9299A5",
                          fontSize: 10.5,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {message.message}
                      </Typography>
                    </Box>
                  </TableCell>

                  {/* DATE */}
                  <TableCell>
                    <Typography
                      sx={{
                        color: "#697386",
                        fontSize: 11.5,
                        whiteSpace: "nowrap",
                        fontWeight: 600,
                      }}
                    >
                      {formatDate(message.$createdAt)}
                    </Typography>
                  </TableCell>

                  {/* STATUS */}
                  <TableCell>
                    <Chip
                      label={message.status}
                      size="small"
                      sx={{
                        height: 26,
                        minWidth: 76,
                        borderRadius: "7px",
                        fontSize: 10,
                        fontWeight: 800,

                        bgcolor:
                          message.status === "Read"
                            ? "#EAF5EE"
                            : "#FFF3DF",

                        color:
                          message.status === "Read"
                            ? "#39805D"
                            : "#B17A29",

                        border: "1px solid",
                        borderColor:
                          message.status === "Read"
                            ? "#D5EBDD"
                            : "#F5E4C3",
                      }}
                    />
                  </TableCell>

                  {/* ACTIONS */}
                  <TableCell>
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                    >
                      <Button
                        size="small"
                        onClick={() =>
                          dispatch(setSelectedContact(message))
                        }
                        sx={{
                          minWidth: 58,
                          borderRadius: "7px",
                          color: "#17243D",
                          bgcolor: "#F1F2F5",
                          fontSize: 10.5,
                          fontWeight: 800,
                          textTransform: "none",

                          "&:hover": {
                            bgcolor: "#E6E9EF",
                          },
                        }}
                      >
                        View
                      </Button>

                      <Button
                        size="small"
                        disabled={isDeleting}
                        onClick={() => handleDelete(message.$id)}
                        sx={{
                          minWidth: 58,
                          borderRadius: "7px",
                          color: "#C45B5B",
                          bgcolor: "#FFF1F0",
                          fontSize: 10.5,
                          fontWeight: 800,
                          textTransform: "none",

                          "&:hover": {
                            bgcolor: "#FDE2E0",
                          },
                        }}
                      >
                        Delete
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* PAGINATION */}
      <Box
        sx={{
          px: { xs: 1.5, sm: 2.5 },
          py: 1.5,
          borderTop: "1px solid #F0EEE8",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        <Typography
          sx={{
            color: "#9299A5",
            fontSize: 10.5,
            fontWeight: 600,
          }}
        >
          Total {total} messages
        </Typography>

        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          flexWrap="wrap"
        >
          <Select
            size="small"
            value={limit}
            onChange={(event) =>
              dispatch(setContactLimit(Number(event.target.value)))
            }
            sx={{
              height: 34,
              minWidth: 95,
              borderRadius: "8px",
              fontSize: 11,
              color: "#354052",
              bgcolor: "#FFFFFF",

              "& fieldset": {
                borderColor: "#E9E6DE",
              },
            }}
          >
            {[5, 10, 15, 20].map((value) => (
              <MenuItem key={value} value={value}>
                {value} rows
              </MenuItem>
            ))}
          </Select>

          <TablePagination
            component="div"
            count={total}
            page={page - 1}
            onPageChange={(_, nextPage) =>
              dispatch(setContactPage(nextPage + 1))
            }
            rowsPerPage={limit}
            onRowsPerPageChange={(event) =>
              dispatch(setContactLimit(Number(event.target.value)))
            }
            rowsPerPageOptions={[]}
            sx={{
              overflow: "hidden",

              ".MuiTablePagination-toolbar": {
                minHeight: 36,
                pl: 0.5,
                pr: 0,
              },

              ".MuiTablePagination-selectLabel": {
                display: "none",
              },

              ".MuiTablePagination-input": {
                display: "none",
              },

              ".MuiTablePagination-displayedRows": {
                fontSize: 10.5,
                color: "#697386",
                mx: 1,
              },

              ".MuiTablePagination-actions button": {
                color: "#17243D",
              },
            }}
          />
        </Stack>
      </Box>
    </Paper>
  );
};

export default ContactTable;
