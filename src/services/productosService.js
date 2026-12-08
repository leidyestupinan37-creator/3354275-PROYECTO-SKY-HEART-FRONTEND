import {
  obtenerProductos,
  obtenerProductoPorId,
  obtenerCategorias,
} from "../api/productos";

export const productosService = {
  listar: () => obtenerProductos(),
  obtenerPorId: (id) => obtenerProductoPorId(id),
  listarCategorias: () => obtenerCategorias(),
};