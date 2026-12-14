
import {
  Box,
  FormControl,
  MenuItem,
  Select,
  Switch,
  TableCell,
  TableRow,
  Typography,
  IconButton,
  Tooltip,
} from "@mui/material";

import {
  FiTrash2,
  FiMail,
  FiPhone,
  FiCalendar,
} from "react-icons/fi";

import { toast } from "sonner";

import { useAppDispatch } from "../../../hooks/useRedux";

import {
  deleteAdminUserThunk,
  updateUserRoleThunk,
  updateUserStatusThunk,
} from "../../../store/slice/admin/adminUser.slice";

import type { AdminUser } from "../../../types/interface/Admin/AdminUser.interface";

interface UsersTableRowProps {
  user: AdminUser;
}

const UsersTableRow = ({ user }: UsersTableRowProps) => {
  const dispatch = useAppDispatch();

  const handleRoleChange = async (role: "user" | "vendor") => {
    try {
      const response = await dispatch(
        updateUserRoleThunk({
          rowId: user.$id,
          role,
        }),
      ).unwrap();

      toast.success(response.message);
    } catch (error) {
      toast.error(typeof error === "string" ? error : "Role update failed");
    }
  };

  const handleStatusChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const isActive = event.target.checked;

    try {
      const response = await dispatch(
        updateUserStatusThunk({
          rowId: user.$id,
          isActive,
        }),
      ).unwrap();

      toast.success(response.message);
    } catch (error) {
      toast.error(typeof error === "string" ? error : "Status update failed");
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${user.name}?`,
    );

    if (!confirmed) return;

    try {
      const response = await dispatch(
        deleteAdminUserThunk(user.$id),
      ).unwrap();

      toast.success(response.message);
    } catch (error) {
      toast.error(typeof error === "string" ? error : "User delete failed");
    }
  };

  const isActive = user.isActive ?? true;

  const joinDate = user.$createdAt
    ? new Date(user.$createdAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "N/A";

  return (
    <TableRow
      hover
      sx={{
        bgcolor: "#FFFFFF",
        transition: "all 0.25s ease",

        "&:nth-of-type(even)": {
          bgcolor: "#FBFCFE",
        },

        "& td": {
          py: { xs: 1.6, sm: 2.2 },
          px: { xs: 1.5, sm: 2.5 },
          borderBottom: "1px solid #EEF1F5",
        },

        "&:hover": {
          bgcolor: "#FFFCF4",
          boxShadow: "inset 4px 0 0 #DDBE70",
        },
      }}
    >
      {/* User */}
      <TableCell>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 0.6,
            minWidth: 0,
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: 11, sm: 13 },
              fontWeight: 800,
              color: "#17243D",
              letterSpacing: "0.1px",
              overflowWrap: "anywhere",
            }}
          >
            {user.name}
          </Typography>

          <Tooltip title={user.$id}>
            <Typography
              sx={{
                fontSize: 10,
                color: "#94A0B2",
                maxWidth: 150,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              ID: {user.$id}
            </Typography>
          </Tooltip>
        </Box>
      </TableCell>

      {/* Contact */}
      <TableCell>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.8,
            minWidth: 0,
          }}
        >
          <FiMail size={13} color="#B78B35" />

          <Typography
            sx={{
              fontSize: 11,
              color: "#34466A",
              whiteSpace: "nowrap",
            }}
          >
            {user.email}
          </Typography>
        </Box>

        <Box
          sx={{
            mt: 0.9,
            display: "flex",
            alignItems: "center",
            gap: 0.8,
          }}
        >
          <FiPhone size={13} color="#94A0B2" />

          <Typography
            sx={{
              fontSize: 11,
              color: "#8490A3",
              whiteSpace: "nowrap",
            }}
          >
            {user.phone || "N/A"}
          </Typography>
        </Box>
      </TableCell>

      {/* Join Date */}
      <TableCell>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.9,
          }}
        >
          <FiCalendar size={14} color="#B78B35" />

          <Typography
            sx={{
              fontSize: 11,
              fontWeight: 600,
              color: "#34466A",
              whiteSpace: "nowrap",
            }}
          >
            {joinDate}
          </Typography>
        </Box>
      </TableCell>

      {/* Role */}
      <TableCell>
        <FormControl size="small" sx={{ minWidth: 100 }}>
          <Select
            value={user.role === "vendor" ? "vendor" : "user"}
            onChange={(event) =>
              handleRoleChange(event.target.value as "user" | "vendor")
            }
            sx={{
              height: 35,
              borderRadius: "10px",
              fontSize: 11,
              fontWeight: 700,
              bgcolor: user.role === "vendor" ? "#FFF8E8" : "#F1F5FA",
              color: user.role === "vendor" ? "#98752C" : "#34466A",

              "& fieldset": {
                borderColor: "transparent",
              },

              "&:hover fieldset": {
                borderColor: "#DDBE70",
              },
            }}
          >
            <MenuItem value="user">User</MenuItem>
            <MenuItem value="vendor">Vendor</MenuItem>
          </Select>
        </FormControl>
      </TableCell>

      {/* Status */}
      <TableCell>
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.5,
            px: 1,
            py: 0.3,
            borderRadius: "20px",
            bgcolor: isActive ? "#EAF7F0" : "#FFF0F0",
            whiteSpace: "nowrap",
          }}
        >
          <Switch
            checked={isActive}
            onChange={handleStatusChange}
            size="small"
            color="success"
            sx={{
              width: 35,
              height: 22,
              p: 0,

              "& .MuiSwitch-switchBase": {
                p: "3px",
              },

              "& .MuiSwitch-thumb": {
                width: 16,
                height: 16,
              },

              "& .MuiSwitch-track": {
                borderRadius: 20,
              },
            }}
          />

          <Typography
            sx={{
              fontSize: 10,
              fontWeight: 800,
              color: isActive ? "#16865C" : "#D14343",
            }}
          >
            {isActive ? "Active" : "Inactive"}
          </Typography>
        </Box>
      </TableCell>

      {/* Actions */}
      <TableCell align="center">
        <Tooltip title="Delete User">
          <IconButton
            onClick={handleDelete}
            size="small"
            sx={{
              width: { xs: 32, sm: 35 },
              height: { xs: 32, sm: 35 },
              color: "#D14343",
              bgcolor: "#FFF1F1",
              border: "1px solid #FFE3E3",
              borderRadius: "10px",
              transition: "all 0.2s ease",

              "&:hover": {
                bgcolor: "#D14343",
                color: "#FFFFFF",
                borderColor: "#D14343",
                transform: "translateY(-2px)",
                boxShadow: "0 4px 10px rgba(209,67,67,0.2)",
              },
            }}
          >
            <FiTrash2 size={15} />
          </IconButton>
        </Tooltip>
      </TableCell>
    </TableRow>
  );
};

export default UsersTableRow;
