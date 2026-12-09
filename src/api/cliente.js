import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
  // Descomenta si usas cookies/sesión en el backend y CORS lo permite:
  // withCredentials: true,
});

export default apiClient;