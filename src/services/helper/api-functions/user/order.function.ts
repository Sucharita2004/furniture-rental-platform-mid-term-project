
import { ID, Query, Permission, Role } from "appwrite";

import { databaseId, tabledb } from "../../../../lib/AppwriteClient";

import type {
  CreateOrderPayload,
  Order,
  OrderItem,
  OrderWithItems,
} from "../../../../types/interface/User/Order.interface";

const ordersTableId = import.meta.env.VITE_APPWRITE_ORDERS_TABLE_ID;
const orderItemsTableId = import.meta.env.VITE_APPWRITE_ORDER_ITEMS_TABLE_ID;
const furnitureTableId = import.meta.env.VITE_APPWRITE_FURNITURE_TABLE_ID;

const checkOrderConfig = () => {
  if (
    !databaseId ||
    !ordersTableId ||
    !orderItemsTableId ||
    !furnitureTableId
  ) {
    throw new Error("Appwrite Order configuration is missing.");
  }
};

const calculateTotalDays = (startDate: string, endDate: string): number => {
  const start = new Date(`${startDate.slice(0, 10)}T00:00:00`);
  const end = new Date(`${endDate.slice(0, 10)}T00:00:00`);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    end < start
  ) {
    throw new Error("Invalid rental dates.");
  }

  return (
    Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
  );
};

// Get Furniture Image ID
const getFurnitureImageId = async (
  furnitureId: string,
  payloadImage?: string,
): Promise<string> => {
  const imageId = payloadImage?.trim();

  if (imageId) {
    return imageId;
  }

  try {
    const furniture = await tabledb.getRow({
      databaseId,
      tableId: furnitureTableId,
      rowId: furnitureId,
    });

    const furnitureData = furniture as { image?: string };

    return furnitureData.image?.trim() || "";
  } catch (error) {
    console.log("error",error);
    
    return "";
  }
};

// Create Order
export const createOrderfns = async (payload: CreateOrderPayload) => {
  checkOrderConfig();

  if (!payload.userId) {
    throw new Error("User ID is required.");
  }

  if (!payload.items || payload.items.length === 0) {
    throw new Error("At least one furniture item is required.");
  }

  const preparedItems = await Promise.all(
    payload.items.map(async (item) => {
      const totalDays = calculateTotalDays(
        item.rentalStartDate,
        item.rentalEndDate,
      );

      const subtotal = item.pricePerDay * item.quantity * totalDays;

      if (
        !Number.isFinite(subtotal) ||
        subtotal <= 0 ||
        item.quantity <= 0 ||
        item.pricePerDay <= 0
      ) {
        throw new Error("Invalid furniture booking details.");
      }

      const furnitureImage = await getFurnitureImageId(
        item.furnitureId,
        item.furnitureImage,
      );

      return {
        ...item,
        furnitureImage,
        rentalStartDate: new Date(
          `${item.rentalStartDate.slice(0, 10)}T00:00:00`,
        ).toISOString(),
        rentalEndDate: new Date(
          `${item.rentalEndDate.slice(0, 10)}T00:00:00`,
        ).toISOString(),
        totalDays,
        subtotal,
      };
    }),
  );

  const calculatedTotal = preparedItems.reduce(
    (total, item) => total + item.subtotal,
    0,
  );

  if (
    !Number.isFinite(payload.totalAmount) ||
    payload.totalAmount < calculatedTotal
  ) {
    throw new Error("Invalid order total amount.");
  }

  let createdOrderId: string | null = null;
  const createdItemIds: string[] = [];

  try {
    // Create Main Order
    const order = await tabledb.createRow({
      databaseId,
      tableId: ordersTableId,
      rowId: ID.unique(),

      data: {
        userId: payload.userId,
        userName: payload.userName,
        addressId: payload.addressId || "",
        deliveryAddress: payload.deliveryAddress,
        totalAmount: payload.totalAmount,
        orderStatus: "fulfilled",
        paymentStatus: "Pending",
        paymentMethod: payload.paymentMethod,
        orderDate: new Date().toISOString(),
      },

      permissions: [Permission.read(Role.user(payload.userId))],
    });

    createdOrderId = order.$id;

    const createdItems: OrderItem[] = [];

    // Create Order Items
    for (const item of preparedItems) {
      const createdItem = await tabledb.createRow({
        databaseId,
        tableId: orderItemsTableId,
        rowId: ID.unique(),

        data: {
          orderId: createdOrderId,
          furnitureId: item.furnitureId,
          furnitureName: item.furnitureName,
          furnitureImage: item.furnitureImage || "",
          quantity: item.quantity,
          pricePerDay: item.pricePerDay,
          rentalStartDate: item.rentalStartDate,
          rentalEndDate: item.rentalEndDate,
          totalDays: item.totalDays,
          subtotal: item.subtotal,
        },

        permissions: [Permission.read(Role.user(payload.userId))],
      });

      createdItemIds.push(createdItem.$id);

      createdItems.push(createdItem as unknown as OrderItem);
    }

    return {
      success: true,
      message: "Order created successfully.",
      data: {
        order: order as unknown as Order,
        items: createdItems,
      },
    };
  } catch (error) {
    // Rollback created Order Items
    for (const itemId of createdItemIds) {
      try {
        await tabledb.deleteRow({
          databaseId,
          tableId: orderItemsTableId,
          rowId: itemId,
        });
      } catch (rollbackError) {
       console.log("rollbackError",rollbackError);
       
      }
    }


    if (createdOrderId) {
      try {
        await tabledb.deleteRow({
          databaseId,
          tableId: ordersTableId,
          rowId: createdOrderId,
        });
      } catch (rollbackError) {
     console.log("rollbackError",rollbackError);
     
      }
    }

    throw error;
  }
};

// Get Order Items
export const getOrderItemsfns = async (
  orderId: string
): Promise<{
  rows: OrderItem[];
  total: number;
}> => {
  checkOrderConfig();

  if (!orderId) {
    throw new Error("Order ID is required.");
  }

  const response = await tabledb.listRows({
    databaseId,
    tableId: orderItemsTableId,
    queries: [
      Query.equal("orderId", orderId),
      Query.limit(100),
    ],
  });

  const rows = await Promise.all(
    response.rows.map(async (rawItem) => {
      const item = rawItem as unknown as OrderItem;

      if (item.furnitureImage) {
        return item;
      }

      try {
        const furniture = await tabledb.getRow({
          databaseId,
          tableId: furnitureTableId,
          rowId: item.furnitureId,
        });

        const imageId =
          typeof furniture.image === "string"
            ? furniture.image
            : "";

        return {
          ...item,
          furnitureImage: imageId || "",
        };
      } catch (error) {
        console.log("error",error);
        
        return item;
      }
    })
  );

  return {
    rows,
    total: response.total,
  };
};

// Get Logged-in User Orders with Items
export const getUserOrdersfns = async (
  userId: string,
): Promise<{
  rows: OrderWithItems[];
  total: number;
}> => {
  checkOrderConfig();

  if (!userId) {
    throw new Error("User ID is required.");
  }

  const response = await tabledb.listRows({
    databaseId,
    tableId: ordersTableId,

    queries: [
      Query.equal("userId", userId),
      Query.orderDesc("orderDate"),
      Query.limit(100),
    ],
  });

  const orders = response.rows as unknown as Order[];

  const ordersWithItems: OrderWithItems[] = await Promise.all(
    orders.map(async (order) => {
      const itemResponse = await getOrderItemsfns(order.$id);

      return {
        ...order,
        items: itemResponse.rows,
      };
    }),
  );

  return {
    rows: ordersWithItems,
    total: response.total,
  };
};

// Get All Orders

export const getAllOrdersfns = async ({
  page,
  limit,
}: {
  page: number;
  limit: number;
}): Promise<{
  rows: OrderWithItems[];
  total: number;
}> => {
  checkOrderConfig();

  const response = await tabledb.listRows({
    databaseId,
    tableId: ordersTableId,
    queries: [
      Query.orderDesc("orderDate"),
      Query.limit(limit),
      Query.offset((page - 1) * limit),
    ],
  });

  const orders = response.rows as unknown as Order[];

  const ordersWithItems: OrderWithItems[] = await Promise.all(
    orders.map(async (order) => {
      const itemResponse = await getOrderItemsfns(order.$id);

      return {
        ...order,
        items: itemResponse.rows,
      };
    }),
  );

  return {
    rows: ordersWithItems,
    total: response.total,
  };
};

