
import { useEffect } from "react";
import { Box } from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import UsersHeader from "../../components/Admin/Users/UsersHeader";
import UsersStats from "../../components/Admin/Users/UsersStats";
import UsersTable from "../../components/Admin/Users/UsersTable";

import { getAdminUsersThunk } from "../../store/slice/admin/adminUser.slice";

const AdminUsers = () => {
  const dispatch = useAppDispatch();

  const { pagination } = useAppSelector((state) => state.adminUsers);

  const { page, limit } = pagination;

  useEffect(() => {
    dispatch(getAdminUsersThunk({ page, limit }));
  }, [dispatch, page, limit]);

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
        minWidth: 0,
        minHeight: "100%",
        boxSizing: "border-box",
        backgroundColor: "#F4F1EA",
        p: {
          xs: 1.25,
          sm: 2,
          md: 2.5,
          lg: 3,
        },
        pb: {
          xs: 2.5,
          sm: 3,
          md: 4,
        },
        overflowX: "hidden",

        "& > *": {
          maxWidth: "100%",
          minWidth: 0,
          boxSizing: "border-box",
        },
      }}
    >
      {/* Page Header */}
      <Box sx={{ width: "100%", mb: { xs: 2, sm: 2.5, md: 3 } }}>
        <UsersHeader />
      </Box>

      {/* Statistics */}
      <Box sx={{ width: "100%", mb: { xs: 2, sm: 2.5, md: 3 } }}>
        <UsersStats />
      </Box>

      {/* Users Table */}
      <Box
        sx={{
          width: "100%",
          minWidth: 0,
          overflowX: "auto",
          borderRadius: { xs: "10px", sm: "14px" },
        }}
      >
        <UsersTable />
      </Box>
    </Box>
  );
};

export default AdminUsers;
