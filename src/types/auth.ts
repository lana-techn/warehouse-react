export interface Role {
    id: number;
    name: string;
    count_users?: number;
  }
  
  export interface RolesResponse {
    data: Role[];
    message: string;
  }

  export interface RoleDetailResponse {
    data: {
      id: number;
      name: string;
      created_at: string;
      updated_at: string;
    };
    message: string;
  }
  
  export interface CreateRolePayload {
    name: string;
  }
  
  export interface UpdateRolePayload {
    id: number;
    name: string;
  }
  
  export interface User {
    id: number;
    name: string;
    email: string;
    photo: string;
    phone: string;
    role_name: string;
    roles?: string[];
    token?: string;
    merchant?: import("./merchant").Merchant;
  }

  // New API response structure for users list
  export interface UserListItem {
    id: number;
    name: string;
    email: string;
    phone: string;
    photo: string;
    role_name: string;
  }

  export interface UsersPagination {
    current_page: number;
    total_pages: number;
    total_records: number;
    limit: number;
    has_next: boolean;
    has_prev: boolean;
  }

  export interface UsersResponse {
    data: {
      users: UserListItem[];
      pagination: UsersPagination;
    };
    message: string;
  }

  export interface UsersByRoleResponse {
    data: UserListItem[];
    message: string;
  }

  export interface CreateUserPayload {
    name: string;
    phone: string;
    email: string;
    password: string;
    password_confirmation: string;
    photo: File;
  }  

  export interface UserDetailResponse {
    data: User;
    message?: string;
  }

export interface UpdateUserPayload {
  name: string;
  phone: string;
  email: string;
  password?: string;
  password_confirmation?: string;
  photo?: File; // optional new file
  existingPhotoUrl?: string; // keep existing photo when no new file
}

// Assign Role list response types
export interface UserWithBasicProfile {
  id: number;
  name: string;
  email: string;
  phone: string;
  photo: string;
}

export interface UserRoleItem {
  id: number;
  user_id: number;
  role_id: number;
  user: UserWithBasicProfile;
  role: Role;
}

export interface AssignRolesResponse {
  data: {
    user_roles: UserRoleItem[];
    pagination: UsersPagination;
  };
  message: string;
}