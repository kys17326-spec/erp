/*

거래처 API 전용 모듈
백엔드(Spring Boot) 통신 담당
페이지에서 API 로직 분리

*/

import axios from "../../../shared/api/axios";

// export type Customer = {
//   id: number;
//   name: string;
//   type: "고객" | "공급업체";
//   phone: string;
//   address: string;
// };

import type {
  Customer,
  // CreateCustomerRequest,
} from "../types/customer";


export const customerApi = {
  getCustomers: async (): Promise<Customer[]> => {
    const response = await axios.get("/customers");
    return response.data.data;
  },

  getCustomer: async (id: number): Promise<Customer> => {
    const response = await axios.get(`/customers/${id}`);
    return response.data.data;
  },

  createCustomer: async (
    customer: Omit<Customer, "id">
  ) => {
    const response = await axios.post(
      "/customers",
      customer
    );

    return response.data;
  },

  updateCustomer: async (
    id: number,
    customer: Omit<Customer, "id">
  ) => {
    const response = await axios.put(
      `/customers/${id}`,
      customer
    );

    return response.data;
  },

  deleteCustomer: async (id: number) => {
    const response = await axios.delete(
      `/customers/${id}`
    );

    return response.data;
  },
};