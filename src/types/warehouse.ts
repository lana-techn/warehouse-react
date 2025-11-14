import { Product } from "./product";

export interface Warehouse {
  id: number;
  name: string;
  address: string;
  phone: string;
  photo: string;
  products: Product[];
}

// New API response mapping for list endpoint
export interface WarehouseItem {
  id: number;
  name: string;
  address: string;
  photo: string;
  phone: string;
  count_product: number;
}

export interface WarehouseProduct {
  id: number;
  warehouse_id: number;
  product_id: number;
  stock: number;
  warehouse: Warehouse;
  product: Product;
}

export interface CreateWarehousePayload {
  name: string;
  address: string;
  phone: string;
  photo: string;
}

// Warehouses list response with pagination (new API)
export interface WarehousesPagination {
  current_page: number;
  total_pages: number;
  total_records: number;
  limit: number;
  has_next: boolean;
  has_prev: boolean;
}

export interface WarehousesResponse {
  data: {
    warehouses: WarehouseItem[];
    pagination: WarehousesPagination;
  };
  message: string;
}

// Response for warehouses by product id
export interface WarehousesByProductResponse {
  data: WarehouseItem[];
  message: string;
}

export interface AssignWarehouseProductPayload {
  product_id: number;
  stock: number;
  warehouse_id: number;
  warehouse_product_id?: number;
}

// New interface for warehouse detail assignment request body
export interface AssignWarehouseDetailPayload {
  product_id: number;
  stock: number;
}

// New interface for warehouse product with detailed product info
export interface WarehouseProductDetail {
  id: number;
  warehouse_id: number;
  product_id: number;
  product_name: string;
  product_about: string;
  product_photo: string;
  product_price: number;
  product_category: string;
  product_category_photo: string;
  stock: number;
  warehouse: {
    id: number;
    name: string;
    address: string;
    photo: string;
    phone: string;
    count_product: number;
  };
}

// Response interface for /warehouse-products/:warehouse_id endpoint
export interface WarehouseProductsResponse {
  data: {
    id: number;
    name: string;
    address: string;
    photo: string;
    phone: string;
    warehouse_products: WarehouseProductDetail[];
  };
  message: string;
}

// Response interface for single warehouse product fetch
export interface SingleWarehouseProductResponse {
  data: {
    id: number;
    warehouse_id: number;
    product_id: number;
    product_name: string;
    product_about: string;
    product_photo: string;
    product_price: number;
    product_category: string;
    product_category_photo: string;
    stock: number;
    warehouse: {
      id: number;
      name: string;
      address: string;
      photo: string;
      phone: string;
      count_product: number;
    };
  };
  message: string;
}