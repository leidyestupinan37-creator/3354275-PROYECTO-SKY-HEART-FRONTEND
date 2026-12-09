import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const normalizarRol = (rol) => {
  if (!rol) return "";
  if (typeof rol === "string") return rol.trim().toUpperCase();
  return String(rol?.rol || rol?.nombre || rol?.authority || rol?.role || "")
    .trim()
    .toUpperCase();
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe utilizarse dentro de AuthProvider");
  }

  const { user, roles = [] } = context;

  const listaRaw =
    Array.isArray(user?.roles) && user.roles.length > 0
      ? user.roles
      : Array.isArray(roles)
      ? roles
      : [];

  const rolesNormalizados = listaRaw.map(normalizarRol).filter(Boolean);
  const rolPrincipal = rolesNormalizados.length > 0 ? rolesNormalizados[0] : null;

  return {
    ...context,
    roles: rolesNormalizados,
    rolPrincipal,
  };
};

export default useAuth;