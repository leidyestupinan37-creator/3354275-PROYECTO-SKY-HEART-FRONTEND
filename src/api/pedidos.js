import apiClient from "./client";

export const obtenerPedidos = async () => {
  const { data } = await apiClient.get("/api/pedidos");
  return data;
};

export const crearPedido = async (pedidoPayload) => {
  const { data } = await apiClient.post("/api/pedidos", pedidoPayload);
  return data;
};