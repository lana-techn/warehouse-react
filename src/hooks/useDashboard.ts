import { useQuery } from "@tanstack/react-query";
import { authService } from "../api/authService";
import { DashboardResponse, KeeperDashboardResponse } from "../types/dashboard";
import { AxiosError } from "axios";
import apiClient from "../api/axiosConfig";

// Hook untuk mendapatkan dashboard data Manager
export const useManagerDashboard = () => {
  return useQuery<DashboardResponse, AxiosError>({
    queryKey: ["Manager-dashboard"],
    queryFn: async () => {
      const response = await authService.fetchManagerDashboard();
      return response;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
  });
};

// Hook untuk mendapatkan dashboard data Keeper
export const useKeeperDashboard = (merchantId: number, userId: number) => {
  return useQuery<KeeperDashboardResponse, AxiosError>({
    queryKey: ["keeper-dashboard", merchantId, userId],
    queryFn: async () => {
      const response = await apiClient.get(`/dashboard/keeper/merchant/${merchantId}?user_id=${userId}`);
      return response.data;
    },
    enabled: !!merchantId && !!userId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
  });
};
