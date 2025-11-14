import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import apiClient from "../api/axiosConfig";
import { AxiosError } from "axios";
import { Product, CreateProductPayload, ApiErrorResponse, ProductsResponse, ProductItem } from "../types/types" 
import { useNavigate } from "react-router-dom";

// Fetch All Products dengan pagination
export const useFetchProducts = (page: number = 1, limit: number = 10) => {
  return useQuery<ProductsResponse, AxiosError>({
    queryKey: ["products", page, limit],
    queryFn: async () => {
      const response = await apiClient.get(`/products?page=${page}&limit=${limit}`);
      return response.data;
    },
  });
};

// Fetch Single Product by ID
export const useFetchProduct = (id: number) => {
  return useQuery<ProductItem, AxiosError>({
    queryKey: ["product", id],
    queryFn: async () => {
      const response = await apiClient.get(`/products/${id}`);
      return response.data.data;
    },
    enabled: !!id,
  });
}; 


// Create Product
export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<CreateProductPayload, AxiosError<ApiErrorResponse>, CreateProductPayload>({
    mutationFn: async (payload) => {
      const productData = {
        name: payload.name,
        price: payload.price,
        about: payload.about,
        category_id: payload.category_id,
        is_popular: payload.is_popular,
        thumbnail: payload.thumbnail,
        barcode: payload.barcode,
      };

      const response = await apiClient.post("/products", productData, {
        headers: { "Content-Type": "application/json" },
      });

      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      navigate("/products");

    },
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<
  Product, // response type
    AxiosError<ApiErrorResponse>, // error type
    { id: number } & CreateProductPayload // payload
  >({
    mutationFn: async ({ id, ...payload }) => {
      const productData = {
        name: payload.name,
        price: payload.price,
        about: payload.about,
        category_id: payload.category_id,
        is_popular: payload.is_popular,
        thumbnail: payload.thumbnail,
        barcode: payload.barcode,
      };

      const response = await apiClient.put(`/products/${id}`, productData, {
        headers: { "Content-Type": "application/json" },
      });

      return response.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["product", id] });
      navigate("/products");

    },
  });
};


// Delete Product
export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.delete(`/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
};



