export interface SignupPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export interface SignupInputType {
  name: keyof SignupPayload;
  label: string;
  type: string;
  placeholder: string;
}