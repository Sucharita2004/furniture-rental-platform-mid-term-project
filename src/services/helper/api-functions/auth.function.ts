
import { ID, Query } from "appwrite";

import { account, tabledb } from "../../../lib/AppwriteClient";

import type { LoginPayload } from "../../../types/interface/auth/login.interface";

import type { SignupPayload } from "../../../types/interface/auth/signup.interface";

// Register User
export const registerfns = async (data: SignupPayload) => {
  try {
    const response = await account.create({
      userId: ID.unique(),
      name: data.name,
      email: data.email,
      password: data.password,
    });

    // Create temporary session for database permission
    await account.createEmailPasswordSession({
      email: data.email,
      password: data.password,
    });

    const databaseId = import.meta.env.VITE_APPWRITE_DATABASE_ID;
    const tableId = import.meta.env.VITE_APPWRITE_USERS_TABLE_ID;

    const userResponse = await tabledb.createRow({
      databaseId,
      tableId,
      rowId: response.$id,
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        role: "user",
        authUserId: response.$id,
        isActive: true,
      },
    });

    // Delete temporary session
    await account.deleteSession({
      sessionId: "current",
    });

    return {
      success: true,
      message: "User Registered Successfully",
      data: userResponse,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error?.message || "Registration Failed",
      data: null,
    };
  }
};

// Login User

export const loginfns = async (data: LoginPayload) => {
  try {
    await account.createEmailPasswordSession({
      email: data.email,
      password: data.password,
    });

    
    const loggedInUser = await account.get();

    const response = await tabledb.listRows({
      databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
      tableId: import.meta.env.VITE_APPWRITE_USERS_TABLE_ID,
      queries: [
        Query.equal("authUserId", loggedInUser.$id),
      ],
    });

    if (response.rows.length === 0) {
      await account.deleteSession({
        sessionId: "current",
      });

      return {
        success: false,
        message: "User profile not found!",
        data: null,
      };
    }

    const user = response.rows[0];

    if (user.isActive === false) {
      await account.deleteSession({
        sessionId: "current",
      });

      return {
        success: false,
        message: "Your account is inactive. Please contact admin.",
        data: null,
      };
    }

    return {
      success: true,
      message: "User Login Successfully",
      data: {
        $id: loggedInUser.$id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  } catch (error: any) {
    return {
      success: false,
      message: error?.message || "Login Failed",
      data: null,
    };
  }
};


// Logout User
export const logoutfns = async () => {
  try {
    await account.deleteSession({
      sessionId: "current",
    });

    return {
      success: true,
      message: "User Logout Successfully",
      data: null,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error?.message || "Logout Failed",
      data: null,
    };
  }
};
