import { loginRequest, registroRequest } from "../api/auth";

const TOKEN_KEY = "token";
const USER_KEY = "usuario";

const cleanToken = (rawToken) => {
  if (!rawToken || typeof rawToken !== "string") return null;
  return rawToken.startsWith("Bearer ")
    ? rawToken.slice(7).trim()
    : rawToken.trim();
};

export const authService = {
  async login(credentials) {
    const data = await loginRequest(credentials);
    const token = cleanToken(data?.token || data?.accessToken || data?.jwt || null);

    if (!token) {
      throw new Error("El backend no devolvió el token JWT en la respuesta del login.");
    }

    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(data));
    return { user: data, token };
  },

  async register(payload) {
    return await registroRequest(payload);
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  getToken() {
    return localStorage.getItem(TOKEN_KEY) || null;
  },

  getStoredUser() {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  getRoles(user = this.getStoredUser()) {
    if (!user?.roles) return [];
    return Array.isArray(user.roles) ? user.roles : Array.from(user.roles);
  },

  hasRole(role, user = this.getStoredUser()) {
    return this.getRoles(user).includes(role);
  },
};