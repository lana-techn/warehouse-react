// User Profile API response types
export interface UserProfile {
  id: number;
  name: string;
  email: string;
  phone: string;
  photo: string;
  role_name: string;
}

export interface UserProfileResponse {
  data: UserProfile;
  message: string;
}
