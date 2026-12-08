import { obtenerPedidos, crearPedido } from "../api/pedidos";

export const pedidosService = {
  listar: () => obtenerPedidos(),
  crear: (payload) => crearPedido(payload),
};