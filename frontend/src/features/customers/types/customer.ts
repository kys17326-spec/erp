export type CustomerType =
  | "고객"
  | "공급업체";

export interface Customer {
  id: number;
  name: string;
  type: CustomerType;
  phone: string;
  address: string;
}

export interface CreateCustomerRequest {
  name: string;
  type: CustomerType;
  phone: string;
  address: string;
}

export interface UpdateCustomerRequest {
  name: string;
  type: CustomerType;
  phone: string;
  address: string;
}

export interface CustomerResponse {
  id: number;
  name: string;
  type: CustomerType;
  phone: string;
  address: string;
}

export interface CustomerFormValues {
  name: string;
  type: CustomerType;
  phone: string;
  address: string;
}