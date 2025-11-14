// Dashboard types
export interface DashboardData {
  total_revenue: number;
  total_transactions: number;
  products_sold: number;
  total_merchants: number;
  total_keepers: number;
}

export interface DashboardResponse {
  data: DashboardData;
  message: string;
  status: string;
}

export interface KeeperDashboardResponse {
  data: {
    total_revenue: number;
    total_transactions: number;
    products_sold: number;
  };
  message: string;
}
