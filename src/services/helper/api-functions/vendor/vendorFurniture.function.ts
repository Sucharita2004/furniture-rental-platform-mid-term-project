import { ID, Permission, Query, Role } from "appwrite";
import { account, storage, tabledb } from "../../../../lib/AppwriteClient";

import type {
  VendorFurniture,
  VendorFurnitureListResponse,
  VendorFurniturePayload,
} from "../../../../types/interface/vendor/VendorFurniture.interface";

const databaseId = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const furnitureTableId = import.meta.env.VITE_APPWRITE_FURNITURE_TABLE_ID;
const furnitureBucketId = import.meta.env.VITE_APPWRITE_CATEGORY_BUCKET_ID;

const checkConfiguration = () => {
  if (!databaseId || !furnitureTableId || !furnitureBucketId) {
    throw new Error("Appwrite Furniture configuration is missing.");
  }
};

const getCurrentVendorId = async () => {
  const user = await account.get();
  return user.$id;
};

// Get Vendor Furniture
export const getVendorFurniturefns = async (
  page: number,
  limit: number,
  searchTerm: string,
  availabilityFilter: string,
): Promise<VendorFurnitureListResponse> => {
  checkConfiguration();

  const vendorId = await getCurrentVendorId();

  const queries = [
    Query.equal("vendorId", vendorId),
    Query.orderDesc("$createdAt"),
    Query.limit(limit),
    Query.offset((page - 1) * limit),
  ];

  if (searchTerm.trim()) {
    queries.push(Query.search("name", searchTerm.trim()));
  }

  if (availabilityFilter === "Available") {
    queries.push(Query.equal("isAvailable", true));
  }

  if (availabilityFilter === "Unavailable") {
    queries.push(Query.equal("isAvailable", false));
  }

  const response = await tabledb.listRows({
    databaseId,
    tableId: furnitureTableId,
    queries,
  });

  return {
    rows: response.rows as unknown as VendorFurniture[],
    total: response.total,
  };
};

// Create Vendor Furniture
export const createVendorFurniturefns = async (
  payload: VendorFurniturePayload,
) => {
  checkConfiguration();

  const vendorId = await getCurrentVendorId();

  let uploadedImageId = "";

  try {
    if (!payload.image) {
      throw new Error("Please select a furniture image.");
    }

    const uploadedFile = await storage.createFile({
      bucketId: furnitureBucketId,
      fileId: ID.unique(),
      file: payload.image,
    });

    uploadedImageId = uploadedFile.$id;

    const response = await tabledb.createRow({
      databaseId,
      tableId: furnitureTableId,
      rowId: ID.unique(),

      data: {
        vendorId,
        name: payload.name,
        description: payload.description,
        categoryId: payload.categoryId,
        pricePerDay: Number(payload.pricePerDay),
        originalPrice: Number(payload.originalPrice),
        stock: Number(payload.stock),
        image: uploadedImageId,
        isAvailable: payload.isAvailable,
        isPublished: false,
        approvalStatus: "pending",
        rejectionReason: "",
        reviewedAt: "",
      },

      permissions: [
        Permission.read(Role.user(vendorId)),
        Permission.update(Role.user(vendorId)),
        Permission.delete(Role.user(vendorId)),
      ],
    });

    return {
      success: true,
      message: "Furniture submitted for admin approval.",
      data: response as unknown as VendorFurniture,
    };
  } catch (error) {
    if (uploadedImageId) {
      await storage
        .deleteFile({
          bucketId: furnitureBucketId,
          fileId: uploadedImageId,
        })
        .catch(() => undefined);
    }

    throw error;
  }
};

// Update Vendor Furniture
export const updateVendorFurniturefns = async (
  furnitureId: string,
  payload: VendorFurniturePayload,
  oldImageId: string,
) => {
  checkConfiguration();

  const vendorId = await getCurrentVendorId();

  const existing = await tabledb.getRow({
    databaseId,
    tableId: furnitureTableId,
    rowId: furnitureId,
  });

  if (existing.vendorId !== vendorId) {
    throw new Error("You are not allowed to update this furniture.");
  }

  const previousImageId = String(existing.image || oldImageId || "");

  let imageId = previousImageId;
  let uploadedImageId = "";

  try {
    if (payload.image) {
      const uploadedFile = await storage.createFile({
        bucketId: furnitureBucketId,
        fileId: ID.unique(),
        file: payload.image,
      });

      uploadedImageId = uploadedFile.$id;
      imageId = uploadedFile.$id;
    }

    const response = await tabledb.updateRow({
      databaseId,
      tableId: furnitureTableId,
      rowId: furnitureId,

      data: {
        name: payload.name,
        description: payload.description,
        categoryId: payload.categoryId,
        pricePerDay: Number(payload.pricePerDay),
        originalPrice: Number(payload.originalPrice),
        stock: Number(payload.stock),
        image: imageId,
        isAvailable: payload.isAvailable,
        isPublished: false,
        approvalStatus: "pending",
        rejectionReason: "",
        reviewedAt: "",
      },
    });

    if (uploadedImageId && previousImageId) {
      await storage
        .deleteFile({
          bucketId: furnitureBucketId,
          fileId: previousImageId,
        })
        .catch((error) => {
          console.error("Old furniture image deletion failed:", error);
        });
    }

    return {
      success: true,
      message: "Furniture updated and resubmitted for approval.",
      data: response as unknown as VendorFurniture,
    };
  } catch (error) {
    if (uploadedImageId) {
      await storage
        .deleteFile({
          bucketId: furnitureBucketId,
          fileId: uploadedImageId,
        })
        .catch(() => undefined);
    }

    throw error;
  }
};

// Delete Vendor Furniture
export const deleteVendorFurniturefns = async (
  furnitureId: string,
  imageId: string,
) => {
  checkConfiguration();

  const vendorId = await getCurrentVendorId();

  const existing = await tabledb.getRow({
    databaseId,
    tableId: furnitureTableId,
    rowId: furnitureId,
  });

  if (existing.vendorId !== vendorId) {
    throw new Error("You are not allowed to delete this furniture.");
  }

  await tabledb.deleteRow({
    databaseId,
    tableId: furnitureTableId,
    rowId: furnitureId,
  });

  if (imageId) {
    await storage
      .deleteFile({
        bucketId: furnitureBucketId,
        fileId: imageId,
      })
      .catch((error) => {
        console.error("Furniture image deletion failed:", error);
      });
  }

  return {
    success: true,
    message: "Furniture deleted successfully.",
  };
};

// Get Furniture Image URL
export const getVendorFurnitureImageUrl = (imageId: string) => {
  if (!imageId) return "";

  return storage.getFileView({
    bucketId: furnitureBucketId,
    fileId: imageId,
  });
};
