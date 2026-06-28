export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: string;
  phone: string;
  joinDate: string;
  lastActive: string;
  avatar?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: "not_started" | "in_progress" | "on_hold" | "completed" | "cancelled";
  priority: "low" | "medium" | "high";
  progress: number;
  startDate: string;
  endDate: string;
  budget: number;
  team: string[];
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: string;
  amount: number;
  status: "processing" | "shipped" | "delivered" | "refunded";
  date: string;
  paymentMethod: string;
  items: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  client: string;
  amount: number;
  status: "paid" | "unpaid" | "overdue" | "draft";
  issueDate: string;
  dueDate: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface QueryParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  role?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  [key: string]: string | number | undefined;
}

export interface ApiError {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}
