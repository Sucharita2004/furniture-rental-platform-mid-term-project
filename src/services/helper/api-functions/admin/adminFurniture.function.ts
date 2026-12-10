import { ID, Query } from "appwrite";
import { storage, tabledb } from "../../../../lib/AppwriteClient";

const databaseId = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const furnitureTableId = import.meta.env.VITE_APPWRITE_FURNITURE_TABLE_ID;
const bucketId = import.meta.env.VITE_APPWRITE_CATEGORY_BUCKET_ID;

const checkConfig = () => {
  if (!databaseId || !furnitureTableId || !bucketId) {
    throw new Error("Furniture Appwrite configuration is missing.");
  }
};

// Get Admin Furniture
export const getAdminFurniturefns = async (
  page: number,
  limit: number,
  approvalStatus?: string,
) => {
  try {
    checkConfig();

    const queries = [
      Query.limit(limit),
      Query.offset((page - 1) * limit),
      Query.orderDesc("$createdAt"),
    ];

    // Approval Status Filter
    if (approvalStatus && approvalStatus !== "all") {
      queries.push(Query.equal("approvalStatus", approvalStatus));
    }

    const response = await tabledb.listRows({
      databaseId,
      tableId: furnitureTableId,
      queries,
    });

    return {
      success: true,
      data: response.rows,
      total: response.total,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to fetch furniture.",
      data: [],
      total: 0,
    };
  }
};

// Create Admin Furniture
export const createAdminFurniturefns = async (payload: {
  name: string;
  description: string;
  categoryId: string;
  pricePerDay: number;
  originalPrice: number;
  stock: number;
  image: File;
  isAvailable: boolean;
  isPublished: boolean;
}) => {
  let uploadedImageId = "";

  try {
    checkConfig();

    const uploadedFile = await storage.createFile({
      bucketId,
      fileId: ID.unique(),
      file: payload.image,
    });

    uploadedImageId = uploadedFile.$id;

    const response = await tabledb.createRow({
      databaseId,
      tableId: furnitureTableId,
      rowId: ID.unique(),
      data: {
        name: payload.name,
        description: payload.description,
        categoryId: payload.categoryId,
        pricePerDay: payload.pricePerDay,
        originalPrice: payload.originalPrice,
        stock: payload.stock,
        image: uploadedImageId,
        isAvailable: payload.isAvailable,
        isPublished: payload.isPublished,
        approvalStatus: "approved",
        rejectionReason: "",
        reviewedAt: new Date().toISOString(),
      },
    });

    return { success: true, data: response };
  } catch (error) {
    if (uploadedImageId) {
      await storage
        .deleteFile({
          bucketId,
          fileId: uploadedImageId,
        })
        .catch(() => undefined);
    }

    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to create furniture.",
    };
  }
};

// Update Admin Furniture
export const updateAdminFurniturefns = async (
  rowId: string,
  payload: {
    name: string;
    description: string;
    categoryId: string;
    pricePerDay: number;
    originalPrice: number;
    stock: number;
    image?: File;
    oldImageId: string;
    isAvailable: boolean;
    isPublished: boolean;
  },
) => {
  let uploadedImageId = "";

  try {
    checkConfig();

    let imageId = payload.oldImageId;

    if (payload.image) {
      const uploadedFile = await storage.createFile({
        bucketId,
        fileId: ID.unique(),
        file: payload.image,
      });

      uploadedImageId = uploadedFile.$id;
      imageId = uploadedImageId;
    }

    const response = await tabledb.updateRow({
      databaseId,
      tableId: furnitureTableId,
      rowId,
      data: {
        name: payload.name,
        description: payload.description,
        categoryId: payload.categoryId,
        pricePerDay: payload.pricePerDay,
        originalPrice: payload.originalPrice,
        stock: payload.stock,
        image: imageId,
        isAvailable: payload.isAvailable,
        isPublished: payload.isPublished,
      },
    });

    if (payload.image && payload.oldImageId) {
      await storage
        .deleteFile({
          bucketId,
          fileId: payload.oldImageId,
        })
        .catch(() => undefined);
    }

    return { success: true, data: response };
  } catch (error) {
    if (uploadedImageId) {
      await storage
        .deleteFile({
          bucketId,
          fileId: uploadedImageId,
        })
        .catch(() => undefined);
    }

    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to update furniture.",
    };
  }
};

// Admin Accept / Reject Vendor Furniture
export const reviewVendorFurniturefns = async (
  rowId: string,
  status: "approved" | "rejected",
  rejectionReason = "",
) => {
  try {
    checkConfig();

    const existing = await tabledb.getRow({
      databaseId,
      tableId: furnitureTableId,
      rowId,
    });

    if (!existing.vendorId) {
      throw new Error("This furniture is not a vendor submission.");
    }

    const response = await tabledb.updateRow({
      databaseId,
      tableId: furnitureTableId,
      rowId,
      data: {
        approvalStatus: status,
        isPublished: status === "approved",
        rejectionReason: status === "rejected" ? rejectionReason.trim() : "",
        reviewedAt: new Date().toISOString(),
      },
    });

    return {
      success: true,
      message:
        status === "approved"
          ? "Furniture approved successfully."
          : "Furniture rejected successfully.",
      data: response,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to review furniture.",
    };
  }
};

// Delete Admin Furniture
export const deleteAdminFurniturefns = async (
  rowId: string,
  imageId: string,
) => {
  try {
    checkConfig();

    await tabledb.deleteRow({
      databaseId,
      tableId: furnitureTableId,
      rowId,
    });

    if (imageId) {
      await storage
        .deleteFile({
          bucketId,
          fileId: imageId,
        })
        .catch(() => undefined);
    }

    return { success: true, data: { $id: rowId } };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to delete furniture.",
    };
  }
};

// Update Furniture Availability
export const updateFurnitureStatusfns = async (
  rowId: string,
  isAvailable: boolean,
) => {
  try {
    checkConfig();

    const response = await tabledb.updateRow({
      databaseId,
      tableId: furnitureTableId,
      rowId,
      data: { isAvailable },
    });

    return { success: true, data: response };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to update status.",
    };
  }
};

// Get Furniture Image URL
export const getFurnitureImageUrl = (imageId: string) => {
  if (!imageId || !bucketId) return "";

  return storage.getFileView({
    bucketId,
    fileId: imageId,
  });
};
