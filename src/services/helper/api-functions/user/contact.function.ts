import { ID, Query } from "appwrite";

import {
  tabledb,
  databaseId,
  contactTableId,
} from "../../../../lib/AppwriteClient";

import type {
  ContactFormData,
  ContactMessage,
  ContactStatus,
} from "../../../../types/interface/User/Contact.interface";

const checkConfig = () => {
  if (!databaseId || !contactTableId) {
    throw new Error("Contact Messages Appwrite configuration is missing.");
  }
};

// Create message
export const createContactMessage = async (
  payload: ContactFormData
): Promise<ContactMessage> => {
  checkConfig();

  const response = await tabledb.createRow({
    databaseId,
    tableId: contactTableId,
    rowId: ID.unique(),
    data: {
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      subject: payload.subject,
      message: payload.message.trim(),
      status: "Unread",
    },
  });

  return response as unknown as ContactMessage;
};

// Get messages
export const getAllContactMessages = async ({
  page = 1,
  limit = 10,
  status,
}: {
  page?: number;
  limit?: number;
  status?: ContactStatus | "All";
} = {}): Promise<{ rows: ContactMessage[]; total: number }> => {
  checkConfig();

  const queries = [
    Query.orderDesc("$createdAt"),
    Query.limit(limit),
    Query.offset((page - 1) * limit),
  ];

  if (status && status !== "All") {
    queries.push(Query.equal("status", status));
  }

  const response = await tabledb.listRows({
    databaseId,
    tableId: contactTableId,
    queries,
  });

  return {
    rows: response.rows as unknown as ContactMessage[],
    total: response.total,
  };
};

// Get all messages for statistics
export const getContactMessageStats = async (): Promise<ContactMessage[]> => {
  checkConfig();

  const response = await tabledb.listRows({
    databaseId,
    tableId: contactTableId,
    queries: [
      Query.orderDesc("$createdAt"),
      Query.limit(500),
    ],
  });

  return response.rows as unknown as ContactMessage[];
};

// Update status
export const updateContactMessageStatus = async (
  id: string,
  status: ContactStatus
): Promise<ContactMessage> => {
  checkConfig();

  const response = await tabledb.updateRow({
    databaseId,
    tableId: contactTableId,
    rowId: id,
    data: { status },
  });

  return response as unknown as ContactMessage;
};

// Delete message
export const deleteContactMessage = async (
  id: string
): Promise<string> => {
  checkConfig();

  await tabledb.deleteRow({
    databaseId,
    tableId: contactTableId,
    rowId: id,
  });

  return id;
};