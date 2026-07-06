import api from "./api";
import type { User, PaginatedResponse, QueryParams } from "@/types/api.types";

// Mock data
const mockUsers: User[] = Array.from({ length: 50 }, (_, i) => ({
  id: `user-${i + 1}`,
  name: [
    "Ahmed Hassan", "Mohamed Seif", "Sarah Johnson", "Mohammed Ali", "Emily Chen", "Omar Khalil",
    "Jessica Brown", "Yusuf Ibrahim", "Maria Garcia", "Khalid Nasser", "Anna Schmidt",
    "Tariq Rahman", "Sophie Martin", "Faisal Ahmed", "Laura Wilson", "Hassan Malik",
    "Emma Davis", "Nabil Farouk", "Olivia Taylor", "Samir Haddad", "Rachel Green",
  ][i % 20],
  email: `user${i + 1}@company.com`,
  role: ["admin", "manager", "editor", "viewer"][i % 4],
  department: ["Engineering", "Marketing", "Sales", "HR", "Finance"][i % 5],
  status: i % 7 === 0 ? "inactive" : "active",
  phone: `+1 (555) ${String(100 + i).padStart(3, "0")}-${String(1000 + i).padStart(4, "0")}`,
  joinDate: new Date(2023, i % 12, (i % 28) + 1).toISOString(),
  lastActive: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
  avatar: undefined,
}));

export const usersService = {
  getUsers: async (params?: QueryParams): Promise<PaginatedResponse<User>> => {
    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 800));

    let filtered = [...mockUsers];

    if (params?.search) {
      const search = params.search.toLowerCase();
      filtered = filtered.filter(
        (u) =>
          u.name.toLowerCase().includes(search) ||
          u.email.toLowerCase().includes(search)
      );
    }

    if (params?.status && params.status !== "all") {
      filtered = filtered.filter((u) => u.status === params.status);
    }

    if (params?.role && params.role !== "all") {
      filtered = filtered.filter((u) => u.role === params.role);
    }

    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const start = (page - 1) * limit;
    const paginatedData = filtered.slice(start, start + limit);

    return {
      data: paginatedData,
      total: filtered.length,
      page,
      limit,
      totalPages: Math.ceil(filtered.length / limit),
    };
  },

  getUser: async (id: string): Promise<User> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const user = mockUsers.find((u) => u.id === id);
    if (!user) throw new Error("User not found");
    return user;
  },

  createUser: async (data: Partial<User>): Promise<User> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: data.name || "",
      email: data.email || "",
      role: data.role || "viewer",
      department: data.department || "",
      status: "active",
      phone: data.phone || "",
      joinDate: new Date().toISOString(),
      lastActive: new Date().toISOString(),
    };
    mockUsers.unshift(newUser);
    return newUser;
  },

  updateUser: async (id: string, data: Partial<User>): Promise<User> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const index = mockUsers.findIndex((u) => u.id === id);
    if (index === -1) throw new Error("User not found");
    mockUsers[index] = { ...mockUsers[index], ...data };
    return mockUsers[index];
  },

  deleteUser: async (id: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const index = mockUsers.findIndex((u) => u.id === id);
    if (index !== -1) mockUsers.splice(index, 1);
  },
};
