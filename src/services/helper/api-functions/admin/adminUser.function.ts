import { Query } from "appwrite";
import { tabledb } from "../../../../lib/AppwriteClient";

const databaseId = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const tableId = import.meta.env.VITE_APPWRITE_USERS_TABLE_ID;

// Get all non-admin users with pagination
export const getAdminUsersfns = async (
  page: number,
  limit: number,
) => {
  try {
    const response = await tabledb.listRows({
      databaseId,
      tableId,
      queries: [
        Query.notEqual("role", "admin"),
        Query.limit(limit),
        Query.offset((page - 1) * limit),
        Query.orderDesc("$createdAt"),
      ],
    });

    return {
      success: true,
      message: "Users fetched successfully",
      data: response.rows,
      total: response.total,
    };
  } catch (error: any) {
    console.log("Error fetching admin users", error);

    return {
      success: false,
      message: error?.message || "Failed to fetch users",
      data: [],
      total: 0,
    };
  }
};

// Update user role
export const updateUserRolefns = async (
  rowId: string,
  role: "user" | "vendor",
) => {
  try {
    const response = await tabledb.updateRow({
      databaseId,
      tableId,
      rowId,
      data: { role },
    });

    return {
      success: true,
      message: "User role updated successfully",
      data: response,
    };
  } catch (error: any) {
    console.log("Error updating user role", error);

    return {
      success: false,
      message: error?.message || "Role update failed",
      data: null,
    };
  }
};

// Update user status
export const updateUserStatusfns = async (rowId: string, isActive: boolean) => {
  try {
    const response = await tabledb.updateRow({
      databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
      tableId: import.meta.env.VITE_APPWRITE_USERS_TABLE_ID,
      rowId,
      data: {
        isActive: isActive,
      },
    });

    return {
      success: true,
      message: "User Status Updated Successfully",
      data: response,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error?.message || "User Status Update Failed",
      data: null,
    };
  }
};

// Delete user profile row
export const deleteAdminUserfns = async (rowId: string) => {
  try {
    await tabledb.deleteRow({
      databaseId,
      tableId,
      rowId,
    });

    return {
      success: true,
      message: "User deleted successfully",
      data: { $id: rowId },
    };
  } catch (error: any) {
    console.log("Error deleting user", error);

    return {
      success: false,
      message: error?.message || "User delete failed",
      data: null,
    };
  }
};

