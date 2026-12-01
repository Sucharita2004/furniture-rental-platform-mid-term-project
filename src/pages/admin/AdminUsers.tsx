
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
        minWidth: 0,
        minHeight: "100%",
        pb: 4,
      }}
    >
      {/* Page Header */}
      <UsersHeader />

      {/* Statistics */}
      <UsersStats />

      {/* Users Table */}
      <UsersTable />
    </Box>
  );
};

export default AdminUsers;
