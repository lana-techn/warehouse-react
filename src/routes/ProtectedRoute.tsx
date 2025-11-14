import { JSX, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getCurrentUserFromCache, isUserLoggedIn, hasRole } from "../utils/userUtils";

interface ProtectedRouteProps {
  children: JSX.Element;
  roles?: string[];
}

const ProtectedRoute = ({ children, roles }: ProtectedRouteProps) => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    // Cek apakah user sudah login menggunakan cached data
    if (!isUserLoggedIn()) {
      navigate("/login", { replace: true });
      setIsCheckingAuth(false);
      return;
    }

    // Jika ada roles yang diperlukan, cek authorization
    if (roles && roles.length > 0) {
      // Coba ambil data dari cache terlebih dahulu
      const cachedUser = getCurrentUserFromCache();
      if (cachedUser) {
        const hasRequiredRole = roles.some(role => {
          const hasRoleResult = hasRole(role);
          return hasRoleResult;
        });
        
        
        if (!hasRequiredRole) {
          navigate("/unauthorized", { replace: true });
          setIsCheckingAuth(false);
          return;
        }
        
        setIsCheckingAuth(false);
        return;
      }
    }

    // Jika tidak ada roles atau user data sudah tersedia dari useAuth
    if (!loading && user) {

      if (roles && roles.length > 0) {
        const hasRequiredRole = roles.some(role => user.roles?.includes(role));
        if (!hasRequiredRole) {
          navigate("/unauthorized", { replace: true });
          setIsCheckingAuth(false);
          return;
        }
      }
      
      setIsCheckingAuth(false);
    } else if (!loading && !user) {
      navigate("/login", { replace: true });
      setIsCheckingAuth(false);
    }
  }, [user, roles, loading, navigate]);

  // Show loading while checking authentication
  if (isCheckingAuth || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-monday-blue mx-auto mb-4"></div>
          <p className="text-monday-gray">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // Final check before rendering
  if (!user && !getCurrentUserFromCache()) {
    return null;
  }

  return children;
};

export default ProtectedRoute;
