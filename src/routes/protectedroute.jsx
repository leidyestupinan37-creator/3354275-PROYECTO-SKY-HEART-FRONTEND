
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const normalizarRol = (rol) => {
  if (!rol) return "";
  if (typeof rol === "string") return rol.trim().toUpperCase();
  return String(rol?.rol || rol?.nombre || rol?.authority || rol?.role || "")
    .trim()
    .toUpperCase();
};

export default function ProtectedRoute({
  children,
  allowedRoles = [],
  redirectTo = "/",
}) {
  const { isAuthenticated, roles = [] } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (Array.isArray(allowedRoles) && allowedRoles.length > 0) {
    const permitidos = allowedRoles.map(normalizarRol).filter(Boolean);
    const rolesUsuario = (Array.isArray(roles) ? roles : [])
      .map(normalizarRol)
      .filter(Boolean);

    const autorizado = permitidos.some((rol) => rolesUsuario.includes(rol));

    if (!autorizado) {
      return <Navigate to={redirectTo} replace />;
    }
  }

  return children;
}


