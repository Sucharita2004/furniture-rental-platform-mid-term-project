import { useEffect } from "react";

import { Box, Alert, Button } from "@mui/material";

import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import ContactHeader from "../../components/Admin/Contact/ContactHeader";
import ContactStats from "../../components/Admin/Contact/ContactStats";
import ContactTable from "../../components/Admin/Contact/ContactTable";
import ContactDetailsDialog from "../../components/Admin/Contact/ContactDetailsDialog";

import {
  getContactMessagesThunk
} from "../../store/slice/user/contact.slice";

const AdminContact = () => {
  const dispatch = useAppDispatch();

  const {
    page,
    limit,
    statusFilter,
    isError,
  } = useAppSelector((state) => state.contact);

  useEffect(() => {
    dispatch(
      getContactMessagesThunk({
        page,
        limit,
        status: statusFilter,
      })
    );
  }, [dispatch, page, limit, statusFilter]);

  const handleRetry = () => {
    dispatch(
      getContactMessagesThunk({
        page,
        limit,
        status: statusFilter,
      })
    )
      .unwrap()
      .then(() => toast.success("Messages refreshed."))
      .catch(() => toast.error("Unable to refresh messages."));
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#F7F6F2",
        p: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <Box maxWidth={1500} mx="auto">
        <ContactHeader />

        <ContactStats />

        {isError && (
          <Alert
            severity="error"
            action={
              <Button color="inherit" size="small" onClick={handleRetry}>
                Retry
              </Button>
            }
            sx={{ mb: 3, borderRadius: 2 }}
          >
            {isError}
          </Alert>
        )}

        <ContactTable />

        <ContactDetailsDialog />
      </Box>
    </Box>
  );
};

export default AdminContact;