import apiClient from "./client";

export const obtenerProductos = async () => {
  const { data } = await apiClient.get("/api/productos");
  return data;
};

export const obtenerProductoPorId = async (id) => {
  const { data } = await apiClient.get(`/api/productos/${id}`);
  return data;
};

export const obtenerCategorias = async () => {
  const { data } = await apiClient.get("/api/categorias");
  return data;
};