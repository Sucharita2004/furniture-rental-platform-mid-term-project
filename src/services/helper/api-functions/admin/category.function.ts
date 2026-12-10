import { ID, Query } from "appwrite";
import {
  categoryBucketId,
  categoryTableId,
  databaseId,
  storage,
  tabledb,
} from "../../../../lib/AppwriteClient";
import type { Category, CategoryFormValues } from "../../../../types/interface/Admin/category.interface";

const furnitureTableId = import.meta.env.VITE_APPWRITE_FURNITURE_TABLE_ID;

const checkConfiguration = () => {
  if (!databaseId || !categoryTableId || !categoryBucketId) {
    throw new Error("Appwrite Category configuration is missing.");
  }
};

export const getCategoryImageUrl = (imageId: string) => {
  return storage
    .getFileView({
      bucketId: categoryBucketId,
      fileId: imageId,
    })
    .toString();
};

export const getAllAdminCategoriesfns = async () => {
  checkConfiguration();

  const allRows: Category[] = [];
  const limit = 100;
  let offset = 0;

  try {
    while (true) {
      const response = await tabledb.listRows({
        databaseId,
        tableId: categoryTableId,
        queries: [
          Query.limit(limit),
          Query.offset(offset),
          Query.orderDesc("$createdAt"),
        ],
      });
      const categoryRows = response.rows as unknown as Category[];

      allRows.push(...categoryRows);

      offset += response.rows.length;

      if (response.rows.length === 0 || offset >= response.total) {
        break;
      }
    }

    return {
      rows: allRows,
      total: allRows.length,
    };
  } catch (error) {
    console.error("Get All Categories Error:", error);
    throw error;
  }
};

export const getadminCategoryListfns = async (params: {
  page: number;
  limit: number;
}) => {
  checkConfiguration();

  const response = await tabledb.listRows({
    databaseId,
    tableId: categoryTableId,
    queries: [
      Query.orderDesc("$createdAt"),
      Query.limit(params.limit),
      Query.offset((params.page - 1) * params.limit),
    ],
  });

  return {
    rows: response.rows,
    total: response.total,
  };
};

export const createCategoryfns = async (payload: CategoryFormValues) => {
  checkConfiguration();

  if (!payload.image) {
    throw new Error("Please select a category image.");
  }

  let uploadedImageId: string | null = null;

  try {
    const uploadedFile = await storage.createFile({
      bucketId: categoryBucketId,
      fileId: ID.unique(),
      file: payload.image,
    });

    uploadedImageId = uploadedFile.$id;

    const response = await tabledb.createRow({
      databaseId,
      tableId: categoryTableId,
      rowId: ID.unique(),
      data: {
        name: payload.name.trim(),
        description: payload.description.trim(),
        imageId: uploadedImageId,
        isPublished: true,
      },
    });

    return response;
  } catch (error) {
    if (uploadedImageId) {
      try {
        await storage.deleteFile({
          bucketId: categoryBucketId,
          fileId: uploadedImageId,
        });
      } catch (cleanupError) {
        console.error("Category image cleanup failed:", cleanupError);
      }
    }

    throw error;
  }
};

export const updateCategoryfns = async (params: {
  id: string;
  payload: CategoryFormValues;
  oldImageId: string;
}) => {
  checkConfiguration();

  let newImageId: string | null = null;

  try {
    if (params.payload.image) {
      const uploadedFile = await storage.createFile({
        bucketId: categoryBucketId,
        fileId: ID.unique(),
        file: params.payload.image,
      });

      newImageId = uploadedFile.$id;
    }

    const response = await tabledb.updateRow({
      databaseId,
      tableId: categoryTableId,
      rowId: params.id,
      data: {
        name: params.payload.name.trim(),
        description: params.payload.description.trim(),
        ...(newImageId ? { imageId: newImageId } : {}),
      },
    });

    if (newImageId && params.oldImageId) {
      try {
        await storage.deleteFile({
          bucketId: categoryBucketId,
          fileId: params.oldImageId,
        });
      } catch (cleanupError) {
        console.error("Old category image cleanup failed:", cleanupError);
      }
    }

    return response;
  } catch (error) {
    if (newImageId) {
      try {
        await storage.deleteFile({
          bucketId: categoryBucketId,
          fileId: newImageId,
        });
      } catch (cleanupError) {
        console.error("New category image cleanup failed:", cleanupError);
      }
    }

    throw error;
  }
};

export const statusUpdateCategoryfns = async (category: {
  id: string;
  isPublished: boolean;
}) => {
  checkConfiguration();

  return await tabledb.updateRow({
    databaseId,
    tableId: categoryTableId,
    rowId: category.id,
    data: {
      isPublished: category.isPublished,
    },
  });
};

export const deleteCategoryfns = async (category: {
  id: string;
  imageId: string;
}) => {
  checkConfiguration();

  if (!furnitureTableId) {
    throw new Error("Furniture table configuration is missing.");
  }

  const furnitureResponse = await tabledb.listRows({
    databaseId,
    tableId: furnitureTableId,
    queries: [Query.equal("categoryId", category.id), Query.limit(10)],
  });

  if (furnitureResponse.total > 0) {
    throw new Error(
      "Cannot delete this category. Furniture products are assigned to this category.",
    );
  }

  await tabledb.deleteRow({
    databaseId,
    tableId: categoryTableId,
    rowId: category.id,
  });

  if (category.imageId) {
    try {
      await storage.deleteFile({
        bucketId: categoryBucketId,
        fileId: category.imageId,
      });
    } catch (error) {
      console.error("Category image cleanup failed:", error);
    }
  }

  return category.id;
};
