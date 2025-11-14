
import { AxiosError } from "axios";
import apiClient from "../api/axiosConfig";
import { ApiErrorResponse, CreateCategoryPayload, CategoriesResponse, CategoryItem } from "../types/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom"; 

export const useFetchCategories = (page: number = 1, limit: number = 10) => {
  return useQuery<CategoriesResponse, AxiosError>({
    queryKey: ["categories", page, limit],
    queryFn: async () => {
      const response = await apiClient.get(`/categories?page=${page}&limit=${limit}`);
      return response.data;
    },
  });
};

// Fetch Single Category by ID
export const useFetchCategory = (id: number) => {
  return useQuery<CategoryItem, AxiosError>({
    queryKey: ["category", id],
    queryFn: async () => {
      const response = await apiClient.get(`/categories/${id}`);
      return response.data.data;
    },
    enabled: !!id, // Prevent fetching when id is undefined
  });
};

export const useCreateCategory = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<CreateCategoryPayload, AxiosError<ApiErrorResponse>, CreateCategoryPayload>({
    mutationFn: async (payload: CreateCategoryPayload) => {
      const categoryData = {
        name: payload.name,
        tagline: payload.tagline,
        photo: payload.photo,
      };

      const response = await apiClient.post("/categories", categoryData, {
        headers: { "Content-Type": "application/json" },
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] }); // Refresh category list
      navigate("/categories");
    },
  });
}; 

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<
    CategoryItem, // response type
    AxiosError<ApiErrorResponse>, // error type
    { id: number } & CreateCategoryPayload // payload
  >({
    mutationFn: async ({ id, ...payload }) => {
      const categoryData = {
        name: payload.name,
        tagline: payload.tagline,
        photo: payload.photo,
      };

      const response = await apiClient.put(`/categories/${id}`, categoryData, {
        headers: { "Content-Type": "application/json" },
      });

      return response.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["category", id] });
      navigate("/categories");

    },
  });
};


export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.delete(`/categories/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    }, 
  });
};

