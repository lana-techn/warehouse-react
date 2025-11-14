import apiClient from "./axiosConfig";
import { User, UserProfileResponse, ImageUploadResponse } from "../types/types";
import { AxiosError } from "axios";
// import Cookies from "js-cookie"; // ✅ Import js-cookie

// Interface untuk response users list
interface UserListItem {
  id: number;
  name: string;
  email: string;
  phone: string;
  photo: string;
  role_name: string;
}

interface UsersListResponse {
  data: {
    users: UserListItem[];
    pagination: {
      current_page: number;
      total_pages: number;
      total_records: number;
      limit: number;
      has_next: boolean;
      has_prev: boolean;
    };
  };
  message: string;
}

export const authService = {
  fetchUser: async (): Promise<User | null> => {
    try {
      
      // Coba ambil data user dari localStorage terlebih dahulu
      const cachedUserData = localStorage.getItem('userData');
      if (cachedUserData) {
        const userData = JSON.parse(cachedUserData);
        return userData;
      }
      
      const { data } = await apiClient.get("/auth/me");
      
      // Handle response structure untuk current user
      const userData = {
        id: data.data?.id || data.id,
        name: data.data?.name || data.name || data.data?.email?.split('@')[0] || data.email?.split('@')[0],
        email: data.data?.email || data.email,
        photo: data.data?.photo || data.photo || "",
        phone: data.data?.phone || data.phone || "",
        role_name: data.data?.role_name || data.role_name || data.roles || "",
        roles: data.data?.role_name ? [data.data.role_name] : (data.roles ? [data.roles] : []),
        merchant: data.data?.merchant || data.merchant || null
      };
      
      return userData;
    } catch (error) {
      if (error instanceof AxiosError) {
        throw new Error(error.response?.data?.message || "Error fetching user.");
      }
      throw new Error("Unexpected error. Please try again.");
    }
  },

  login: async (email: string, password: string): Promise<User> => {
    try { 
      const { data } = await apiClient.post(
        "/auth/login",
        { email, password },
      ); 
      
      // Simpan token ke localStorage
      if (data.data.token) {
        localStorage.setItem('token', data.data.token);
      } else {
        console.log("⚠️ Token tidak tersedia dalam response");
      }
      
      // Return user data dengan struktur yang benar sesuai interface User
      const userData = {
        id: data.data.user.id,
        name: data.data.user.name || data.data.user.email.split('@')[0], // Fallback ke email jika name tidak ada
        email: data.data.user.email,
        photo: data.data.user.photo || "", // Default empty string
        phone: data.data.user.phone || "", // Default empty string
        token: data.data.token,
        role_name: data.data.user.roles || "",
        roles: [data.data.user.roles], // Convert string role ke array
        merchant: data.data.user.merchant || null // Default null jika tidak ada
      };
      
      // Simpan user data ke localStorage untuk menghindari fetch ulang
      localStorage.setItem('userData', JSON.stringify(userData));
      
      return userData;
    } catch (error) {
      
      if (error instanceof AxiosError) {
        throw new Error(error.response?.data?.message || "Invalid credentials.");
      }
      throw new Error("Unexpected error. Please try again.");
    }
  }, 

    logout: async (): Promise<void> => {
      // Hapus semua data dari localStorage tanpa hit API
      localStorage.removeItem('token');
      localStorage.removeItem('userData');
      localStorage.removeItem('userProfileData');
      localStorage.removeItem('merchantData');
      
      // Clear all localStorage data
      localStorage.clear();
      
      // Redirect ke login page
      window.location.href = "/login";
    },

    // Function untuk mendapatkan list users (untuk halaman UserList)
    fetchUsersList: async (page: number = 1, limit: number = 10): Promise<UsersListResponse> => {
      try {
        const { data } = await apiClient.get(`/users?page=${page}&limit=${limit}`);
        
        return data;
      } catch (error) {
        if (error instanceof AxiosError) {
          throw new Error(error.response?.data?.message || "Error fetching users list.");
        }
        throw new Error("Unexpected error. Please try again.");
      }
    },

    // Helper function untuk mendapatkan cached user data
    getCachedUserData: (): User | null => {
      try {
        const cachedUserData = localStorage.getItem('userData');
        if (cachedUserData) {
          return JSON.parse(cachedUserData);
        }
        return null;
      } catch (error) {
        return null;
      }
    },

    // Helper function untuk menghapus cached user data
    clearCachedUserData: (): void => {
      localStorage.removeItem('userData');
    },

    // Function untuk mendapatkan dashboard data Manager
    fetchManagerDashboard: async () => {
      try {
        const { data } = await apiClient.get("/dashboard/Manager");
        
        return data;
      } catch (error) {
        if (error instanceof AxiosError) {
          throw new Error(error.response?.data?.message || "Error fetching dashboard data.");
        }
        throw new Error("Unexpected error. Please try again.");
      }
    },

    // Function untuk mendapatkan user profile by ID
    fetchUserProfile: async (userId: number): Promise<UserProfileResponse> => {
      try {
        const { data } = await apiClient.get(`/users/${userId}`);
        
        // Cache user profile data di localStorage
        if (data.data) {
          localStorage.setItem('userProfileData', JSON.stringify(data.data));
        }
        
        return data;
      } catch (error) {
        if (error instanceof AxiosError) {
          throw new Error(error.response?.data?.message || "Error fetching user profile.");
        }
        throw new Error("Unexpected error. Please try again.");
      }
    },

    // Helper function untuk mendapatkan cached user profile data
    getCachedUserProfileData: (): any => {
      try {
        const cachedData = localStorage.getItem('userProfileData');
        return cachedData ? JSON.parse(cachedData) : null;
      } catch (error) {
        console.error('Error parsing cached user profile data:', error);
        return null;
      }
    },

    // Helper function untuk menghapus cached user profile data
    clearCachedUserProfileData: (): void => {
      localStorage.removeItem('userProfileData');
    },

    // Function untuk upload product image
    uploadProductImage: async (imageFile: File): Promise<ImageUploadResponse> => {
      try {
        const formData = new FormData();
        formData.append('image', imageFile);

        const { data } = await apiClient.post('/upload-product/product-image', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        
        return data;
      } catch (error) {
        if (error instanceof AxiosError) {
          throw new Error(error.response?.data?.message || "Error uploading product image.");
        }
        throw new Error("Unexpected error. Please try again.");
      }
    },

    // Function untuk upload category image
    uploadCategoryImage: async (imageFile: File): Promise<ImageUploadResponse> => {
      try {
        const formData = new FormData();
        formData.append('image', imageFile);

        const { data } = await apiClient.post('/upload-product/category-image', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        
        return data;
      } catch (error) {
        if (error instanceof AxiosError) {
          throw new Error(error.response?.data?.message || "Error uploading category image.");
        }
        throw new Error("Unexpected error. Please try again.");
      }
    },

    // Function untuk upload merchant image
    uploadMerchantImage: async (imageFile: File): Promise<ImageUploadResponse> => {
      try {
        const formData = new FormData();
        formData.append('image', imageFile);

        const { data } = await apiClient.post('/upload-merchant', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        
        return data;
      } catch (error) {
        if (error instanceof AxiosError) {
          throw new Error(error.response?.data?.message || "Error uploading merchant image.");
        }
        throw new Error("Unexpected error. Please try again.");
      }
    },

    // Function untuk upload warehouse image
    uploadWarehouseImage: async (imageFile: File): Promise<ImageUploadResponse> => {
      try {
        const formData = new FormData();
        formData.append('image', imageFile);

        const { data } = await apiClient.post('/upload-warehouse', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        
        return data;
      } catch (error) {
        if (error instanceof AxiosError) {
          throw new Error(error.response?.data?.message || "Error uploading warehouse image.");
        }
        throw new Error("Unexpected error. Please try again.");
      }
    },
};
