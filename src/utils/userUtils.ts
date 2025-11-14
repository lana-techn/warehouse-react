import { authService } from "../api/authService";
import { User } from "../types/types";

/**
 * Utility functions untuk menangani user data
 */

// Mendapatkan data user yang sedang login (dari cache atau API)
export const getCurrentUser = async (): Promise<User | null> => {
  return await authService.fetchUser();
};

// Mendapatkan data user dari cache saja (tanpa API call)
export const getCurrentUserFromCache = (): User | null => {
  return authService.getCachedUserData();
};

// Mengecek apakah user sudah login
export const isUserLoggedIn = (): boolean => {
  const token = localStorage.getItem('token');
  const userData = localStorage.getItem('userData');
  return !!(token && userData);
};

// Mendapatkan role user yang sedang login
export const getCurrentUserRole = (): string | null => {
  const userData = getCurrentUserFromCache();
  return userData?.roles?.[0] || null;
};

// Mengecek apakah user memiliki role tertentu (case insensitive)
export const hasRole = (role: string): boolean => {
  const userRole = getCurrentUserRole();
  
  // Case insensitive comparison
  const hasRoleResult = userRole?.toLowerCase() === role.toLowerCase();
  
  return hasRoleResult;
};

// Mengecek apakah user adalah Manager (case insensitive)
export const isManager = (): boolean => {
  return hasRole('Manager');
};

// Mengecek apakah user adalah Keeper (case insensitive)
export const isKeeper = (): boolean => {
  return hasRole('Keeper');
};

// Logout dan clear semua data
export const logoutUser = async (): Promise<void> => {
  await authService.logout();
};

// Helper functions untuk user profile cache
export const getCachedUserProfile = (): any => {
  return authService.getCachedUserProfileData();
};

export const clearCachedUserProfile = (): void => {
  authService.clearCachedUserProfileData();
};
