export interface User {
  $id: string;
  name: string;
  email: string;
  role: string;
}

export interface AuthState {
  authDialog: boolean;
  authMode: "LOGIN" | "REGISTER";
  logoutDialog: boolean;
  isLoading: boolean;
  isError: string | null;
  passwordVisibility: boolean;
  isAuthenticate: boolean;
  role: string | null;
  user: User | null;
}