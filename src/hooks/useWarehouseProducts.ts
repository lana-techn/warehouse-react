import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import apiClient from "../api/axiosConfig";
import { ApiErrorResponse, AssignWarehouseProductPayload, AssignWarehouseDetailPayload, WarehouseProduct, WarehouseProductsResponse, SingleWarehouseProductResponse } from "../types/types";
import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";

// Fetch warehouse products with detailed product info
export const useFetchWarehouseProducts = (warehouseId: number) => {
  return useQuery<WarehouseProductsResponse, AxiosError>({
    queryKey: ["warehouse-products", warehouseId],
    queryFn: async () => {
      const response = await apiClient.get(`/warehouse-products/${warehouseId}`);
      return response.data;
    },
    enabled: !!warehouseId,
  });
};

// Fetch single warehouse product stock for editing
export const useFetchWarehouseProductStock = (warehouseId: number, productId: number) => {
  return useQuery<SingleWarehouseProductResponse, AxiosError>({
    queryKey: ["warehouse-product-stock", warehouseId, productId],
    queryFn: async () => {
      const response = await apiClient.get(`/warehouse-products/${warehouseId}/detail/${productId}`);
      return response.data;
    },
    enabled: !!warehouseId && !!productId,
  });
};

export const useAssignWarehouseProduct = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<
    AssignWarehouseDetailPayload,
    AxiosError<ApiErrorResponse>,
    { warehouse_id: number } & AssignWarehouseDetailPayload
  >({
    mutationFn: async ({ warehouse_id, ...payload }) => {
      const response = await apiClient.post(
        `/warehouse-products/${warehouse_id}`,
        payload
      );
      return response.data;
    },
    onSuccess: (_, { warehouse_id }) => {
      queryClient.invalidateQueries({ queryKey: ["warehouse-products", warehouse_id] });
      queryClient.invalidateQueries({ queryKey: ["warehouse", warehouse_id] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["warehouses"] });
      navigate(`/warehouse-products/${warehouse_id}`);
    },
  });
};

export const useUpdateWarehouseProduct = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<
    WarehouseProduct, // Expecting updated warehouse product response
    AxiosError<ApiErrorResponse>,
    AssignWarehouseProductPayload
  >({
    mutationFn: async ({ warehouse_id, product_id, stock, warehouse_product_id }) => {

      const formData = {
        stock: stock,
        product_id: product_id,
      }

      const response = await apiClient.put(
        `/warehouse-products/${warehouse_id}/detail/${warehouse_product_id}`,
        formData,
      );

      return response.data;
    },
    onSuccess: (_, { warehouse_id, product_id }) => {
      queryClient.invalidateQueries({ queryKey: ["warehouse-product-stock", warehouse_id, product_id] }); // Refresh stock data
      queryClient.invalidateQueries({ queryKey: ["warehouse", warehouse_id] }); // Refresh warehouse data
      navigate(`/warehouse-products/${warehouse_id}`);

    },
  });
};

