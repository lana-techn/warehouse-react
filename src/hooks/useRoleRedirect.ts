import { useEffect } from "react";
import { useAuth } from "./useAuth";
import { useNavigate } from "react-router-dom";
import { getCurrentUserFromCache, isManager, isKeeper, getCurrentUserRole } from "../utils/userUtils";

export const useRoleRedirect = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    console.log("🔄 useRoleRedirect: Checking user roles...", { user, loading });
    
    // Coba ambil data dari cache terlebih dahulu untuk redirect yang lebih cepat
    const cachedUser = getCurrentUserFromCache();
    if (cachedUser) {
      console.log("👤 useRoleRedirect: Using cached user data for redirect");
      const userRole = getCurrentUserRole();
      console.log("👤 User role from cache:", userRole);
      
      if (isManager()) {
        console.log("🎯 Redirecting to /overview (Manager) - from cache");
        navigate("/overview");
        return;
      } else if (isKeeper()) {
        console.log("🎯 Redirecting to /overview-merchant (Keeper) - from cache");
        navigate("/overview-merchant");
        return;
      } else {
        console.log("⚠️ No matching role found for redirect - from cache");
      }
    }
    
    // Fallback ke useAuth jika cache tidak tersedia
    if (!loading && user?.roles) {
      console.log("👤 User roles from useAuth:", user.roles[0]);
      
      // Case insensitive role checking
      const userRolesLower = user.roles[0];
      
      if (userRolesLower == "Manager") {
        console.log("🎯 Redirecting to /overview (Manager) - from useAuth");
        navigate("/overview");
      } else if (userRolesLower == "Keeper") {
        console.log("🎯 Redirecting to /overview-merchant (Keeper) - from useAuth");
        navigate("/overview-merchant");
      } else {
        console.log("⚠️ No matching role found for redirect - from useAuth");
      }
    }
  }, [user, loading, navigate]);
};
