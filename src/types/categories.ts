// Categories API response types
export interface CategoryItem {
  id: number;
  name: string;
  tagline: string;
  photo: string;
  count_product: number;
}

export interface CategoriesPagination {
  current_page: number;
  total_pages: number;
  total_records: number;
  limit: number;
  has_next: boolean;
  has_prev: boolean;
}

export interface CategoriesResponse {
  data: {
    categories: CategoryItem[];
    pagination: CategoriesPagination;
  };
  message: string;
}

export interface CategoryDetailResponse {
  data: CategoryItem;
  message: string;
}

// Category creation payload
export interface CreateCategoryPayload {
  name: string;
  tagline: string;
  photo: string; // URL after upload
}
