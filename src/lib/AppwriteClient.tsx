import { Account, Client, Storage, TablesDB } from "appwrite";

export const client = new Client();

client
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

export const account = new Account(client);

export const tabledb = new TablesDB(client);

export const storage = new Storage(client);
export const databaseId = import.meta.env.VITE_APPWRITE_DATABASE_ID;
export const categoryTableId = import.meta.env.VITE_APPWRITE_CATEGORY_TABLE_ID;
export const categoryBucketId = import.meta.env
  .VITE_APPWRITE_CATEGORY_BUCKET_ID;
export const contactTableId = import.meta.env
  .VITE_APPWRITE_CONTACT_MESSAGES_TABLE_ID;
