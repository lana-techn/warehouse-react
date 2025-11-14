// Products API response types
export interface ProductCategory {
  id: number;
  name: string;
  tagline: string;
  photo: string;
  count_product: number;
}

export interface ProductItem {
  id: number;
  name: string;
  barcode: string;
  price: number;
  about: string;
  category_id: number;
  thumbnail: string;
  is_popular: boolean;
  category: ProductCategory;
}

export interface ProductsPagination {
  current_page: number;
  total_pages: number;
  total_records: number;
  limit: number;
  has_next: boolean;
  has_prev: boolean;
}

export interface ProductsResponse {
  data: {
    products: ProductItem[];
    pagination: ProductsPagination;
  };
  message: string;
}

export interface ProductDetailResponse {
  data: ProductItem;
  message: string;
}
