import { Merchant } from "./merchant";
import { Category, Product } from "./product";

export interface Transaction {
  id: number;
  name: string;
  phone: string;
  sub_total: number;
  tax_total: number;
  grand_total: number;
  merchant_id: number;
  created_at: string;
  updated_at: string;
  merchant_name: string;
  merchant: Merchant;
  transaction_products: TransactionProduct[];
}

export interface TransactionProduct {
  id: number;
  transaction_id: number;
  product_id: number;
  quantity: number;
  price: number;
  sub_total: number;
  created_at: string;
  updated_at: string;
  product: Product;
  product_photo: string;
  product_name: string;
  product_about: string;
  category: Category;
}

export interface CreateTransactionPayload {
  name: string;
  phone: string;
  email: string;
  address: string;
  merchant_id: number;
  products: { product_id: number; quantity: number; price: number }[];
}

export interface CreateNewTransaction {
  merchantId: number;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  products: import("./cart").CartProduct[];
}

export interface CreateTransactionResponse {
  message: string;
  data: {
    transaction_id: number;
    order_id: string;
    payment_token: string;
  };
};

// Transaction details response
export interface TransactionDetailsResponse {
  message: string;
  data: {
    id: number;
    name: string;
    phone: string;
    email: string;
    address: string;
    sub_total: number;
    tax_total: number;
    grand_total: number;
    merchant_id: number;
    merchant_name: string;
    payment_status: string;
    payment_method: string;
    transaction_code: string;
    order_id: string;
    notes: string;
    transaction_products: {
      id: number;
      product_id: number;
      product_name: string;
      product_photo: string;
      product_about: string;
      quantity: number;
      price: number;
      sub_total: number;
      transaction_id: number;
      category: {
        id: number;
        name: string;
        photo: string;
      };
    }[];
  };
};

// Transaction list response untuk merchant
export interface MerchantTransactionItem {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  sub_total: number;
  tax_total: number;
  grand_total: number;
  merchant_id: number;
  merchant_name: string;
  payment_status: string;
  payment_method: string;
  transaction_code: string;
  order_id: string;
  notes: string;
  transaction_products: {
    id: number;
    product_id: number;
    product_name: string;
    product_photo: string;
    product_about: string;
    quantity: number;
    price: number;
    sub_total: number;
    transaction_id: number;
    category: {
      id: number;
      name: string;
      photo: string;
    };
  }[];
}

export interface MerchantTransactionsResponse {
  data: {
    transactions: MerchantTransactionItem[];
    pagination: {
      current_page: number;
      total_pages: number;
      total_records: number;
      limit: number;
      has_next: boolean;
      has_prev: boolean;
    };
  };
  message: string;
}