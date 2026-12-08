import { obtenerUsuarios } from "../api/usuarios";

export const usuariosService = {
  listar: () => obtenerUsuarios(),
};