/*

거래처 데이터 조회
거래처 등록
거래처 수정
거래처 삭제
React Query 캐시 관리

*/

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { customerApi } from "../api/customerApi";
import type { Customer } from "../types/customer";

const CUSTOMER_QUERY_KEY = ["customers"];

export const useCustomers = () => {
  return useQuery({
    queryKey: CUSTOMER_QUERY_KEY,
    queryFn: customerApi.getCustomers,
  });
};

export const useCreateCustomer = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (
      customer: Omit<Customer, "id">
    ) => customerApi.createCustomer(customer),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: CUSTOMER_QUERY_KEY,
      });
    },
  });
};

export const useUpdateCustomer = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      customer,
    }: {
      id: number;
      customer: Omit<Customer, "id">;
    }) =>
      customerApi.updateCustomer(
        id,
        customer
      ),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: CUSTOMER_QUERY_KEY,
      });
    },
  });
};

export const useDeleteCustomer = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) =>
      customerApi.deleteCustomer(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: CUSTOMER_QUERY_KEY,
      });
    },
  });
};