import { useMutation, useQuery, useQueryClient, UseQueryOptions } from "@tanstack/react-query";
import apiClient from "../api/axiosConfig";
import { AxiosError } from "axios";
import { ApiErrorResponse, CreateMerchantPayload, Merchant, MerchantsResponse, MerchantProductsResponse, MerchantDetailResponse, BarcodeProductResponse } from "../types/types";
import { useNavigate } from "react-router-dom";

// Fetch All Merchants
export const useFetchMerchants = () => {
  return useQuery<MerchantsResponse, AxiosError>({
    queryKey: ["merchants"],
    queryFn: async () => {
      const response = await apiClient.get("/merchants");
      return response.data;
    },
  });
}; 

export const useFetchMerchant = (
  id: number,
  options?: Partial<UseQueryOptions<Merchant, AxiosError>>
) => {
  return useQuery<Merchant, AxiosError>({
    queryKey: ["merchant", id],
    queryFn: async () => {
      const response = await apiClient.get(`/merchants/${id}`);
      return response.data;
    },
    enabled: !!id, // ✅ default guard
    ...options,     // ✅ allow override
  });
};

export const useCreateMerchant = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<Merchant, AxiosError<ApiErrorResponse>, CreateMerchantPayload>({
    mutationFn: async (payload) => {
      const response = await apiClient.post("/merchants", payload);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["merchants"] });
      navigate("/merchants");
    }
  });
};   

export const useUpdateMerchant = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<
    Merchant,
    AxiosError<ApiErrorResponse>,
    { id: number } & CreateMerchantPayload
  >({
    mutationFn: async ({ id, ...payload }) => {
      // Kirim JSON langsung (photo sudah berbentuk URL)
      const response = await apiClient.put(`/merchants/${id}`, payload);
      return response.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["merchants"] });
      queryClient.invalidateQueries({ queryKey: ["merchant", id] });
      navigate("/merchants");
    },
  });
}; 

// Delete Merchant
export const useDeleteMerchant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.delete(`/merchants/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["merchants"] });
    },
  });
};

export const useMyMerchantProfile = (
  options?: Partial<UseQueryOptions<Merchant, AxiosError>>
) => {
  return useQuery<Merchant, AxiosError>({
    queryKey: ["my-merchant"],
    queryFn: async () => {
      const response = await apiClient.get("/my-merchant");
      return response.data;
    },
    retry: false, 
    ...options,
  });
};

// Fetch merchant by keeper_id
export const useFetchMerchantByKeeperId = (keeperId: number) => {
  return useQuery<MerchantDetailResponse, AxiosError>({
    queryKey: ["merchant-by-keeper", keeperId],
    queryFn: async () => {
      const response = await apiClient.get(`/merchants?keeper_id=${keeperId}`);
      const data = response.data;
      
      // Simpan data merchant ke localStorage
      if (data?.data) {
        localStorage.setItem('merchantData', JSON.stringify(data.data));
      }
      
      return data;
    },
    enabled: !!keeperId,
  });
}; 

// Fetch merchant products by merchant_id
export const useFetchMerchantProducts = (
  merchantId: number,
  options?: Partial<UseQueryOptions<MerchantProductsResponse, AxiosError>>
) => {
  return useQuery<MerchantProductsResponse, AxiosError>({
    queryKey: ["merchant-products", merchantId],
    queryFn: async () => {
      const response = await apiClient.get(`/merchant-products?merchant_id=${merchantId}`);
      return response.data;
    },
    enabled: !!merchantId,
    ...options,
  });
};

// Fetch product by barcode
export const useFetchProductByBarcode = (barcode: string, merchantId: number) => {
  return useQuery<BarcodeProductResponse, AxiosError>({
    queryKey: ["product-by-barcode", barcode, merchantId],
    queryFn: async () => {
      const response = await apiClient.get(`/merchant-products/barcode/${barcode}?merchant_id=${merchantId}`);
      return response.data;
    },
    enabled: !!barcode && !!merchantId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
  });
};