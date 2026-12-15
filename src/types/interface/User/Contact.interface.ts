export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactStatus = "Read" | "Unread";

export interface ContactMessage extends ContactFormData {
  $id: string;
  status: ContactStatus;
  $createdAt: string;
  $updatedAt?: string;
}

export interface ContactState {
  messages: ContactMessage[];
  selectedMessage: ContactMessage | null;
  isLoading: boolean;
  isSubmitting: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  isError: string | null;
  total: number;
  page: number;
  limit: number;
  searchTerm: string;
  statusFilter: "All" | ContactStatus;
}