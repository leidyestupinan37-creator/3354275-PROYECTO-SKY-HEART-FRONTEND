import apiClient from "./client";

export const obtenerUsuarios = async () => {
  const { data } = await apiClient.get("/api/usuarios");
  return data;
};