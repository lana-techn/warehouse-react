import { useQuery } from "@tanstack/react-query";
import { authService } from "../api/authService";
import { AxiosError } from "axios";
import { UserProfileResponse } from "../types/types";

export const useFetchUserProfile = (userId: number) => {
  return useQuery<UserProfileResponse, AxiosError>({
    queryKey: ["userProfile", userId],
    queryFn: async () => {
      // Check cache first
      const cachedData = authService.getCachedUserProfileData();
      if (cachedData && cachedData.id === userId) {
        console.log("📦 Using cached user profile data");
        return {
          data: cachedData,
          message: "User profile retrieved from cache"
        };
      }
      
      // If no cache or different user, fetch from API
      console.log("🌐 Fetching user profile from API");
      const response = await authService.fetchUserProfile(userId);
      return response;
    },
    enabled: !!userId,
    staleTime: 1000 * 60 * 10, // 10 minutes (lebih lama karena ada cache)
    refetchOnWindowFocus: false,
    initialData: () => {
      // Set initial data from cache if available
      const cachedData = authService.getCachedUserProfileData();
      if (cachedData && cachedData.id === userId) {
        return {
          data: cachedData,
          message: "User profile retrieved from cache"
        };
      }
      return undefined;
    },
  });
};
