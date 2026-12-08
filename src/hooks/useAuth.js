import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

// ======================================================
// HOOK PERSONALIZADO DE AUTENTICACIÓN - SKY HEART
// ======================================================

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe utilizarse dentro de AuthProvider");
  }

  const { user, roles = [] } = context;

  // Rol principal del usuario (útil para redirecciones rápidas tras el login)
  const rolPrincipal =
    Array.isArray(user?.roles) && user.roles.length > 0
      ? user.roles[0]
      : Array.isArray(roles) && roles.length > 0
      ? roles[0]
      : null;

  return {
    ...context,
    rolPrincipal,
  };
};

export default useAuth;