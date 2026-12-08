import { obtenerPedidos, crearPedido } from "../api/pedidos";

export const pedidosService = {
  listar: () => obtenerPedidos(),
  crear: (payload) => crearPedido(payload),
};

export const listarPedidos = () => obtenerPedidos();

export const editarPedido = async (pedidoId, cambios) => {
  // Si en ../api/pedidos ya tienes una función como actualizarPedido, llámala aquí:
  // return actualizarPedido(pedidoId, cambios);
  throw new Error(`Falta implementar editarPedido para el pedido ${pedidoId}`);
};