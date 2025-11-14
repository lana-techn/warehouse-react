// components/UserProfileCard.tsx
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useFetchUserProfile } from "../hooks/useUserProfile";
import { getCurrentUserFromCache } from "../utils/userUtils";

const UserProfileCard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  
  // Get user ID from cached data
  const cachedUser = getCurrentUserFromCache();
  const userId = cachedUser?.id;
  
  // Fetch user profile from API
  const { data: userProfileResponse, isPending } = useFetchUserProfile(userId || 0);
  const userProfile = userProfileResponse?.data;

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  // Show loading state while fetching user profile
  if (isPending) {
    return (
      <div className="flex items-center gap-3 h-[92px] bg-white w-fit rounded-3xl p-[18px]">
        <div className="flex rounded-full overflow-hidden size-14 bg-gray-200 animate-pulse"></div>
        <div className="flex flex-col gap-1 min-w-[120px] max-w-[160px] w-fit">
          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-3 bg-gray-200 rounded animate-pulse w-16"></div>
        </div>
        <div className="flex w-6 h-6 bg-gray-200 rounded animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 h-[92px] bg-white w-fit rounded-3xl p-[18px]">
      <div className="flex rounded-full overflow-hidden size-14">
        <img 
          src={userProfile?.photo || "/assets/images/icons/user-grey.svg"} 
          className="size-full object-cover" 
          alt="photo" 
        />
      </div>
      <div className="flex flex-col gap-1 min-w-[120px] max-w-[160px] w-fit">
        <p className="font-semibold">{userProfile?.name || "Loading..."}</p>
        <p className="flex items-center gap-1 font-medium text-monday-gray">
          <img
            src={"/assets/images/icons/user-grey.svg"}
            className="size-4"
            alt="icon"
          />
          {userProfile?.role_name || "Loading..."}
        </p>
      </div>
      <button onClick={handleLogout} className="flex w-6">
        <img
          src="/assets/images/icons/logout.svg"
          className="flex size-6 shrink-0"
          alt="logout"
        />
      </button>
    </div>
  );
};

export default UserProfileCard;
