import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import apiClient from "../api/axiosConfig";
import { AxiosError } from "axios";
import { Warehouse, ApiErrorResponse, CreateWarehousePayload, WarehousesResponse, WarehousesByProductResponse } from "../types/types";
import { useNavigate } from "react-router-dom";

// Fetch All Warehouses
// export const useFetchWarehouses = () => {
//   return useQuery<Warehouse[], AxiosError>({
//     queryKey: ["warehouses"],
//     queryFn: async () => {
//       const response = await apiClient.get("/warehouses");
//       return response.data;
//     },
//   });
// };

export const useFetchWarehouses = (page: number = 1, limit: number = 10) => {
  return useQuery<WarehousesResponse, AxiosError>({
    queryKey: ["warehouses", page, limit],
    queryFn: async () => {
      const response = await apiClient.get(`/warehouses?page=${page}&limit=${limit}`);
      return response.data;
    },
  });
};


// Fetch Single Warehouse by ID
export const useFetchWarehouse = (id: number) => {
  return useQuery<Warehouse, AxiosError>({
    queryKey: ["warehouse", id],
    queryFn: async () => {
      const response = await apiClient.get(`/warehouses/${id}`);
      return response.data.data;
    },
    enabled: !!id,
  });
};

export const useCreateWarehouse = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<CreateWarehousePayload, AxiosError<ApiErrorResponse>, CreateWarehousePayload>({
    mutationFn: async (payload: CreateWarehousePayload) => {
      const response = await apiClient.post("/warehouses", payload);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["warehouses"] }); // Refresh warehouse list
      navigate("/warehouses");
    },
  });
};  

export const useUpdateWarehouse = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<
    Warehouse, // response type
    AxiosError<ApiErrorResponse>, // error type
    { id: number } & CreateWarehousePayload // payload
  >({
    mutationFn: async ({ id, ...payload }) => {
      const response = await apiClient.put(`/warehouses/${id}`, payload);
      return response.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["warehouses"] });
      queryClient.invalidateQueries({ queryKey: ["warehouse", id] });
      navigate("/warehouses");
    },
  });
};

// Fetch warehouses by product id
export const useFetchWarehousesByProduct = (productId: number) => {
  return useQuery<WarehousesByProductResponse, AxiosError>({
    queryKey: ["warehouses-by-product", productId],
    queryFn: async () => {
      const response = await apiClient.get(`/warehouse-products/detail/products/${productId}`);
      return response.data;
    },
    enabled: !!productId,
  });
};

export const useDeleteWarehouse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.delete(`/warehouses/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["warehouses"] });
    }, 
  });
}; 