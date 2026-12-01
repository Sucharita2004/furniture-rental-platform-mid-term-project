export interface AuthState {
  authDialog: boolean;
  logoutDialog: boolean;
  authMode: string;
  isLoading: boolean;
  isError: string | null;
 passwordVisibility:boolean;
  isAuthenticate: boolean;
  role: string | null;
  user: any | null;
}

export interface FormField {
  name: string;
  label: string;
  type: string;
}
