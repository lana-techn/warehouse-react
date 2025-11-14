
import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../api/axiosConfig";
import { AxiosError } from "axios";
import { ApiErrorResponse, AssignProductPayload } from "../types/types"; 
import { useNavigate } from "react-router-dom";

export const useAssignProduct = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<
    any,
    AxiosError<ApiErrorResponse>,
    AssignProductPayload
  >({
    mutationFn: async (payload) => {
      const response = await apiClient.post(
        `/merchant-products`,
        payload
      );
      return response.data;
    },
    onSuccess: (_, { merchant_id }) => {
      queryClient.invalidateQueries({ queryKey: ["merchant-products", merchant_id] });
      queryClient.invalidateQueries({ queryKey: ["merchant", merchant_id] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["warehouses"] });
      navigate(`/merchant-products/${merchant_id}`);
    },
  });
};

export const useUpdateMerchantProduct = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<
    void, // No return data needed
    AxiosError<ApiErrorResponse>,
    AssignProductPayload
  >({
    mutationFn: async ({ merchant_product_id, merchant_id, product_id, warehouse_id, stock }) => {
      const formData = {
        stock: stock,
        merchant_id: merchant_id,
        product_id: product_id,
        warehouse_id: warehouse_id,
      }

      await apiClient.put(
        `/merchant-products/${merchant_product_id}`,
        formData
      );
    },
    onSuccess: (_, { merchant_id, product_id }) => {
      queryClient.invalidateQueries({
        queryKey: ["merchant-product", merchant_id, product_id],
      });
      queryClient.invalidateQueries({ queryKey: ["merchant", merchant_id] });

      navigate(`/merchant-products/${merchant_id}`);

    },
  });
};



