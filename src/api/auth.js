
import apiClient from "./cliente";

export const loginRequest = async ({ user, pass }) => {
  const { data } = await apiClient.post("/api/usuarios-auth/login", { user, pass });
  return data;
};

export const registroRequest = async (payload) => {
  const { data } = await apiClient.post("/api/usuarios-auth/registro", payload);
  return data;
};

export const registroClienteRequest = async (payload) => {
  const { data } = await apiClient.post("/api/usuarios-auth/registro-cliente", payload);
  return data;
};
