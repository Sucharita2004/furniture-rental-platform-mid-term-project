
import { Query } from "appwrite";
import { storage, tabledb } from "../../../../lib/AppwriteClient";

const databaseId = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const furnitureTableId = import.meta.env.VITE_APPWRITE_FURNITURE_TABLE_ID;
const bucketId = import.meta.env.VITE_APPWRITE_CATEGORY_BUCKET_ID;

const checkConfig = () => {
  if (!databaseId || !furnitureTableId || !bucketId) {
    throw new Error("Furniture Appwrite configuration is missing.");
  }
};

export const getProductfns = async () => {
  try {
    checkConfig();

    const response = await tabledb.listRows({
      databaseId,
      tableId: furnitureTableId,
      queries: [
        Query.equal("isPublished", true),
        Query.equal("isAvailable", true),
        Query.limit(100),
        Query.orderDesc("$createdAt"),
      ],
    });

    console.log("Furniture fetched:", response.rows);
    console.log("Furniture count:", response.rows.length);

    return {
      success: true,
      data: response.rows,
    };
  } catch (error) {
    console.error("Furniture fetch error:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to fetch furniture products.",
      data: [],
    };
  }
};


export const getProductImageUrl = (imageId: string) => {
  if (!imageId || !bucketId) return "";

  try {
    return storage
      .getFileView({
        bucketId,
        fileId: imageId,
      })
      .toString();
  } catch (error) {
    console.error("Furniture image URL error:", error);
    return "";
  }
};

export const getProductImageId = (imageId: string | null | undefined) => {
  return imageId?.trim() || "";
};
