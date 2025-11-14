// types/index.ts
export * from "./auth";
export * from "./merchant";
export * from "./product";
export * from "./products";
export * from "./categories";
export * from "./userProfile";
export * from "./imageUpload";
export * from "./transaction";
export * from "./cart";
export * from "./warehouse";
export * from "./shared";
export * from "./dashboard";

export interface PaginationLinkItem {
  url: string | null;
  label: string;
  active: boolean;
}
export interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  links: PaginationLinkItem[];
}

export interface PaginationLinks {
  first: string;
  last: string;
  prev: string | null;
  next: string | null;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
  links: PaginationLinks;
}