import { Product } from "./product";
import { User } from "./auth";

export interface Merchant {
  id: number;
  name: string;
  address: string;
  phone: string;
  photo: string;
  keeper_id: number;
  keeper_name: string;
  product_count: number;
  products?: Product[];
  Keeper?: User;
}

// New API response structure for merchants list
export interface MerchantListItem {
  id: number;
  name: string;
  address: string;
  photo: string;
  phone: string;
  keeper_id: number;
  keeper_name: string;
  product_count: number;
}

export interface MerchantsPagination {
  current_page: number;
  total_pages: number;
  total_records: number;
  limit: number;
  has_next: boolean;
  has_prev: boolean;
}

export interface MerchantsResponse {
  data: {
    message: string;
    data: MerchantListItem[];
    pagination: MerchantsPagination;
  };
  message: string;
  pagination: MerchantsPagination;
}

export interface CreateMerchantPayload {
  name: string;
  address: string;
  phone: string;
  keeper_id: number;
  photo: string;
}

export interface UpdateMerchantPayload {
  id: number;
  name: string;
  address: string;
  phone: string;
  keeper_id: number;
  photo?: File;
}

export interface AssignProductPayload {
  merchant_product_id?: number;
  merchant_id: number;
  warehouse_id: number;
  product_id: number;
  stock: number;
}

// Merchant Products list item and response
export interface MerchantProductItem {
  id: number;
  merchant_id: number;
  product_id: number;
  product_name: string;
  product_about: string;
  product_photo: string;
  product_price: number;
  product_category: string;
  product_category_photo: string;
  stock: number;
  warehouse_id: number;
  warehouse_name: string;
  warehouse_photo: string;
  warehouse_phone: string;
}

export interface MerchantProductsPagination {
  current_page: number;
  total_pages: number;
  total_records: number;
  limit: number;
  has_next: boolean;
  has_prev: boolean;
}

export interface MerchantProductsResponse {
  data: {
    merchant_products: MerchantProductItem[];
    pagination: MerchantProductsPagination;
  };
  message: string;
}

export interface MerchantDetailResponse {
  data: Merchant;
  message: string;
}

// Barcode product response
export interface BarcodeProductResponse {
  data: {
    id: number;
    merchant_id: number;
    product_id: number;
    product_name: string;
    product_about: string;
    product_photo: string;
    product_price: number;
    product_category: string;
    product_category_photo: string;
    stock: number;
    warehouse_id: number;
    warehouse_name: string;
    warehouse_photo: string;
    warehouse_phone: string;
  };
  message: string;
}