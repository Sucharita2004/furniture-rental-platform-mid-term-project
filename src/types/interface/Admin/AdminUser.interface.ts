export interface AdminUser {
  $id: string;
  name: string;
  email: string;
  phone: string;
  role: "user" | "vendor" | "admin";
  isActive: boolean;
  authUserId: string;
   $createdAt: string;
}

export interface AdminUsersState {
  isLoading: boolean;
  isError: string | null;
  adminUsers: AdminUser[];
  searchTerm: string;
  roleFilter: "all" | "user" | "vendor";
  pagination: {
    totalItems: number;
    totalPages: number;
    page: number;
    limit: number;
  };
}


export type AdminUserRole = "user" | "vendor";

export interface UpdateUserRolePayload {
  rowId: string;
  role: AdminUserRole;
}

export interface UpdateUserStatusPayload {
  rowId: string;
  isActive: boolean;
}

export interface GetAdminUsersResponse {
  data: AdminUser[];
  total: number;
}