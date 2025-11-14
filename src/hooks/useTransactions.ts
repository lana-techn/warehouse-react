import { useMutation, useQuery, useQueryClient, UseQueryOptions } from "@tanstack/react-query";
import apiClient from "../api/axiosConfig";
import { AxiosError } from "axios";
import { ApiErrorResponse, CreateTransactionPayload, CreateTransactionResponse, Transaction, MerchantTransactionsResponse, TransactionDetailsResponse } from "../types/types";
import { useTransaction } from "../context/TransactionContext"; 
import { useNavigate } from "react-router-dom"; 


// for Keeper store
export const useCreateTransaction = () => {
  const queryClient = useQueryClient();
  const { transaction, cart, clearTransaction } = useTransaction();
  const navigate = useNavigate();  

  return useMutation<CreateTransactionResponse, AxiosError<ApiErrorResponse>, CreateTransactionPayload>({
    mutationFn: async (payload) => {
      // const response = await apiClient.post("/transactions", payload);
      const response = await apiClient.post<CreateTransactionResponse>("/transactions", payload);
      return response.data;
    },
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["merchant-transactions"] }); // Refresh transaction list

      // 🧠 Calculate all values before clearing
      const subTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const taxTotal = subTotal * 0.1;
      const grandTotal = subTotal + taxTotal;
      const totalItems = cart.length;
      const totalQuantity = cart.reduce((sum, p) => sum + p.quantity, 0);

      // 🚀 Navigate to payment page with payment token
      navigate("/transactions/payment", {
        state: {
          paymentToken: response.data.payment_token,
          transactionId: response.data.transaction_id,
          orderId: response.data.order_id,
          customerName: transaction.name,
          totalItems,
          totalQuantity,
          subTotal,
          taxTotal,
          grandTotal,
        },
      });

      // Clear transaction after navigation
      clearTransaction();
    },
    onError: (error) => {
      console.error("Transaction Error:", error);
      alert(error.response?.data?.message || "Error saving transaction!");
    },
  });
}; 

export const useFetchMerchantTransactions = (
  options?: Partial<UseQueryOptions<Transaction[], AxiosError>>
) => {
  return useQuery<Transaction[], AxiosError>({
    queryKey: ["my-merchant/transactions"],
    queryFn: async () => {
      const response = await apiClient.get("/my-merchant/transactions");
      return response.data;
    },
    retry: false, 
    ...options,
  });
};  

// for Manager
  export const useFetchTransaction = (id: number) => {
    return useQuery<TransactionDetailsResponse, AxiosError>({
      queryKey: ["transaction", id],
      queryFn: async () => {
        const response = await apiClient.get(`/transactions/${id}`);
        return response.data;
      },
      enabled: !!id, // Only fetch if ID is available
    });
  }; 

  export const useFetchAllTransactions = (page: number = 1, limit: number = 10) => {
    return useQuery<Transaction[], AxiosError>({
      queryKey: ["all-transactions"],
      queryFn: async () => {
        const response = await apiClient.get(`/transactions?page=${page}&limit=${limit}`);
        return response.data.data.transactions;
      },
    });
  };

// Fetch latest transactions for merchant
export const useFetchLatestMerchantTransactions = (merchantId: number, limit: number = 2, page: number = 1) => {
  return useQuery<MerchantTransactionsResponse, AxiosError>({
    queryKey: ["latest-merchant-transactions", merchantId, limit, page],
    queryFn: async () => {
      const response = await apiClient.get(`/transactions?merchant_id=${merchantId}&limit=${limit}&page=${page}`);
      return response.data;
    },
    enabled: !!merchantId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
  });
};