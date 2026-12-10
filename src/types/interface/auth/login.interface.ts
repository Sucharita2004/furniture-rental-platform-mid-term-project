import type { ApiResponse } from "../global.interface";
import type { User } from "./auth.interface";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginInputType {
  name: keyof LoginPayload;
  label: string;
  type: string;
  placeholder: string;
}

export interface LoginResponse extends ApiResponse {
  data: User;
}