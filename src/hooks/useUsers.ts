import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import apiClient from "../api/axiosConfig";
import { AxiosError } from "axios";
import { ApiErrorResponse, CreateUserPayload, UpdateUserPayload, User, UsersByRoleResponse, UsersResponse, UserDetailResponse } from "../types/types";
import { ImageUploadResponse } from "../types/imageUpload";
import { useNavigate } from "react-router-dom";


// Fetch All Users dengan pagination
export const useFetchUsers = (page: number = 1, limit: number = 10) => {
  return useQuery<UsersResponse, AxiosError>({
    queryKey: ["users", page, limit],
    queryFn: async () => {
      const response = await apiClient.get("/users");
      return response.data;
    },
  });
};

// Fetch All Users By Role
export const useFetchUsersByRole = (role: string) => {
  return useQuery<UsersByRoleResponse, AxiosError>({
    queryKey: ["users", role],
    queryFn: async () => {
      const response = await apiClient.get(`/users/role/${role}`);
      return response.data;
    },
  });
};

// Fetch Single User by ID
export const useFetchUser = (id: number) => {
  return useQuery<UserDetailResponse, AxiosError>({
    queryKey: ["user", id],
    queryFn: async () => {
      const response = await apiClient.get(`/users/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
};


export const useCreateUser = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<CreateUserPayload, AxiosError<ApiErrorResponse>, CreateUserPayload>({
    mutationFn: async (payload: CreateUserPayload) => {
      let uploadedPhotoUrl: string | undefined = undefined;

      if (payload.photo) {
        const uploadForm = new FormData();
        uploadForm.append("image", payload.photo);
        const uploadRes = await apiClient.post<ImageUploadResponse>("/upload/photo", uploadForm, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        uploadedPhotoUrl = uploadRes.data.data.url;
      }

      const body = {
        name: payload.name,
        phone: payload.phone,
        email: payload.email,
        password: payload.password,
        password_confirmation: payload.password_confirmation,
        photo: uploadedPhotoUrl,
      };

      const response = await apiClient.post("/users", body, {
        headers: { "Content-Type": "application/json" },
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] }); // Refresh product list
      navigate("/users");

    },
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<
    User,
    AxiosError<ApiErrorResponse>,
    { id: number } & UpdateUserPayload
  >({
    mutationFn: async ({ id, ...payload }) => {
      let uploadedPhotoUrl: string | undefined = undefined;

      if (payload.photo) {
        const uploadForm = new FormData();
        uploadForm.append("image", payload.photo);
        const uploadRes = await apiClient.post<ImageUploadResponse>("/upload/photo", uploadForm, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        uploadedPhotoUrl = uploadRes.data.data.url;
      }

      const body = {
        name: payload.name,
        phone: payload.phone,
        email: payload.email,
        ...(payload.password ? { password: payload.password } : {}),
        ...(payload.password_confirmation ? { password_confirmation: payload.password_confirmation } : {}),
        photo: uploadedPhotoUrl ?? payload.existingPhotoUrl,
      };

      const response = await apiClient.put(`/users/${id}`, body, {
        headers: { "Content-Type": "application/json" },
      });

      return response.data;
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      queryClient.invalidateQueries({ queryKey: ["user", id] });
      navigate("/users");

    },
  });
};

// Delete User
export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.delete(`/users/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};
