import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import apiClient from "../api/axiosConfig";
import { AxiosError } from "axios";
import { ApiErrorResponse, AssignRolesResponse } from "../types/types";
import { useNavigate } from "react-router-dom";

interface AssignUserRolePayload {
  user_id: number;
  role_id: number;
}
 
export const useAssignUserRole = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<
    void,
    AxiosError<ApiErrorResponse>,
    AssignUserRolePayload
  >({
    mutationFn: async ({ user_id, role_id }) => {
      await apiClient.post("/assign-role", { user_id, role_id });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] }); // Refresh user data
      navigate("/users");

    },
    onError: (error) => {
      console.error("Failed to assign role:", error.response?.data);
    },
  });
};

// Fetch assigned user roles with pagination
export const useFetchAssignedUserRoles = (page: number = 1, limit: number = 10) => {
  return useQuery<AssignRolesResponse, AxiosError>({
    queryKey: ["assign-role", page, limit],
    queryFn: async () => {
      const response = await apiClient.get(`/assign-role`, { params: { page, limit } });
      return response.data;
    },
  });
};