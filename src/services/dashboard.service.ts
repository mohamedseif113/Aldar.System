export interface DashboardStats {
  totalRevenue: number;
  totalUsers: number;
  totalOrders: number;
  totalSales: number;
  revenueGrowth: number;
  usersGrowth: number;
  ordersGrowth: number;
  salesGrowth: number;
}

export interface ChartDataPoint {
  name: string;
  revenue: number;
  orders: number;
  users: number;
}

export interface OrderStatusData {
  name: string;
  value: number;
  color: string;
}

export interface RecentOrder {
  id: string;
  customer: string;
  amount: number;
  status: "processing" | "shipped" | "delivered" | "refunded";
  date: string;
}

export interface ActivityItem {
  id: string;
  user: string;
  action: string;
  target: string;
  time: string;
  type: "create" | "update" | "delete" | "login";
}

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return {
      totalRevenue: 284750,
      totalUsers: 12847,
      totalOrders: 5623,
      totalSales: 189420,
      revenueGrowth: 12.5,
      usersGrowth: 8.3,
      ordersGrowth: -2.1,
      salesGrowth: 15.7,
    };
  },

  getChartData: async (): Promise<ChartDataPoint[]> => {
    await new Promise((resolve) => setTimeout(resolve, 700));
    return [
      { name: "Jan", revenue: 18500, orders: 420, users: 890 },
      { name: "Feb", revenue: 22300, orders: 380, users: 920 },
      { name: "Mar", revenue: 19800, orders: 450, users: 1050 },
      { name: "Apr", revenue: 28400, orders: 520, users: 1120 },
      { name: "May", revenue: 32100, orders: 610, users: 1280 },
      { name: "Jun", revenue: 27600, orders: 480, users: 1350 },
      { name: "Jul", revenue: 35200, orders: 720, users: 1420 },
      { name: "Aug", revenue: 29800, orders: 560, users: 1380 },
      { name: "Sep", revenue: 38500, orders: 680, users: 1560 },
      { name: "Oct", revenue: 42300, orders: 750, users: 1640 },
      { name: "Nov", revenue: 36800, orders: 620, users: 1580 },
      { name: "Dec", revenue: 45200, orders: 830, users: 1720 },
    ];
  },

  getOrderStatusData: async (): Promise<OrderStatusData[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [
      { name: "Processing", value: 35, color: "#6366f1" },
      { name: "Shipped", value: 28, color: "#3b82f6" },
      { name: "Delivered", value: 25, color: "#10b981" },
      { name: "Refunded", value: 12, color: "#ef4444" },
    ];
  },

  getRecentOrders: async (): Promise<RecentOrder[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [
      { id: "ORD-7291", customer: "Ahmed Hassan", amount: 1250.00, status: "delivered", date: "2024-12-15" },
      { id: "ORD-7290", customer: "Sarah Johnson", amount: 890.50, status: "shipped", date: "2024-12-14" },
      { id: "ORD-7289", customer: "Mohammed Ali", amount: 2340.00, status: "processing", date: "2024-12-14" },
      { id: "ORD-7288", customer: "Emily Chen", amount: 567.25, status: "delivered", date: "2024-12-13" },
      { id: "ORD-7287", customer: "Omar Khalil", amount: 1890.00, status: "refunded", date: "2024-12-12" },
    ];
  },

  getRecentActivity: async (): Promise<ActivityItem[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [
      { id: "1", user: "Ahmed Hassan", action: "created", target: "new project 'Website Redesign'", time: "5 minutes ago", type: "create" },
      { id: "2", user: "Sarah Johnson", action: "updated", target: "user profile settings", time: "15 minutes ago", type: "update" },
      { id: "3", user: "Mohammed Ali", action: "deleted", target: "draft invoice #1234", time: "1 hour ago", type: "delete" },
      { id: "4", user: "Emily Chen", action: "logged in", target: "from new device", time: "2 hours ago", type: "login" },
      { id: "5", user: "Omar Khalil", action: "created", target: "new order #7291", time: "3 hours ago", type: "create" },
      { id: "6", user: "Jessica Brown", action: "updated", target: "project 'Mobile App' status", time: "4 hours ago", type: "update" },
    ];
  },
};
