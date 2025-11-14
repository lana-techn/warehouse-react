import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8080/api/v1", // ✅ Adjusted for API routes
  withCredentials: false, // ✅ Tidak diperlukan untuk JWT authentication
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// ✅ Interceptor untuk Golang Backend
apiClient.interceptors.request.use(async (config) => {
  
  
  // Untuk backend Golang, biasanya menggunakan JWT token
  // Ambil token dari localStorage atau sessionStorage
  const token = localStorage.getItem('token') || sessionStorage.getItem('token');
  
  if (token) {
    
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    
  }

  return config;
});

// ✅ Interceptor untuk menangani response error
apiClient.interceptors.response.use(
  (response) => {
    
    return response;
  },
  (error) => {
    // Jika token expired atau unauthorized, hapus token dan redirect ke login
    if (error.response?.status === 401) {
      
      localStorage.removeItem('token');
      localStorage.removeItem('userData');
      sessionStorage.removeItem('token');
      // Redirect ke halaman login jika diperlukan - DISABLED untuk debugging
      // window.location.href = '/login';
      
    }
    return Promise.reject(error);
  }
);

export default apiClient;
