import api from "./api";

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    avatar?: string;
  };
  token: string;
  refreshToken: string;
}

export const authService = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    // Mock login — replace with real API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (data.username === "admin" && data.password === "admin") {
      return {
        user: {
          id: "1",
          name: "Admin User",
          email: "admin@dashboard.com",
          role: "admin",
        },
        token: "mock-jwt-token-" + Date.now(),
        refreshToken: "mock-refresh-token-" + Date.now(),
      };
    }

    throw new Error("Invalid credentials");
  },

  logout: async (): Promise<void> => {
    // Mock logout
    await new Promise((resolve) => setTimeout(resolve, 500));
  },

  refreshToken: async (refreshToken: string) => {
    const response = await api.post("/auth/refresh", { refreshToken });
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get("/auth/me");
    return response.data;
  },
};
