import { createContext, useContext, useState } from "react";

// ======================================================
// CREACIÓN DEL CONTEXTO DE AUTENTICACIÓN - SKY HEART
// ======================================================

export const AuthContext = createContext(null);

const STORAGE_KEY = "user";

const normalizarRoles = (data = {}) => {
  const rolesRaw = Array.isArray(data.roles)
    ? data.roles
    : data.rol
    ? [data.rol]
    : [];

  return rolesRaw
    .map((r) =>
      (typeof r === "string" ? r : r?.rol || r?.nombre || r?.authority || r?.role || "")
        .trim()
        .toUpperCase()
    )
    .filter(Boolean);
};

// ======================================================
// PROVEEDOR DEL CONTEXTO
// ======================================================

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const usuarioGuardado = sessionStorage.getItem(STORAGE_KEY);
      return usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
    } catch {
      return null;
    }
  });

  // ======================================================
  // INICIAR SESIÓN
  // ======================================================
  const login = (data = {}) => {
    const rolesNormalizados = normalizarRoles(data);

    const usuario = {
      id: data.id ?? null,
      usuarioId: data.usuarioId ?? null,
      user: data.user ?? data.correoUsuario ?? data.email ?? "",
      correoUsuario: data.correoUsuario ?? data.user ?? "",
      nombreCompleto: data.nombreCompleto ?? data.nombre ?? "",
      roles: rolesNormalizados,
      token: data.token ?? null,
      tipoToken: data.tipoToken ?? null,
    };

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(usuario));
    setUser(usuario);
  };

  // ======================================================
  // CERRAR SESIÓN
  // ======================================================
  const logout = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  // ======================================================
  // VERIFICADORES DE ROLES DEL PROYECTO
  // ======================================================
  const tieneRol = (rol) => {
    if (!rol || !Array.isArray(user?.roles)) return false;
    const objetivo = String(rol).trim().toUpperCase();
    return user.roles.includes(objetivo);
  };

  const esAdmin = () =>
    tieneRol("ROLE_ADMINISTRADOR") ||
    tieneRol("ROLE_ADMIN") ||
    tieneRol("ADMINISTRADOR") ||
    tieneRol("ADMIN");

  const esBodega = () => tieneRol("ROLE_BODEGA") || tieneRol("BODEGA");
  const esDomiciliario = () =>
    tieneRol("ROLE_DOMICILIARIO") || tieneRol("DOMICILIARIO");
  const esCliente = () => tieneRol("ROLE_CLIENTE") || tieneRol("CLIENTE");

  const rolPrincipal =
    Array.isArray(user?.roles) && user.roles.length > 0 ? user.roles[0] : null;

  // ======================================================
  // VALORES COMPARTIDOS EN TODA LA APLICACIÓN
  // ======================================================
  return (
    <AuthContext.Provider
      value={{
        user,
        roles: user?.roles ?? [],
        rolPrincipal,
        login,
        logout,
        tieneRol,
        esAdmin,
        esBodega,
        esDomiciliario,
        esCliente,
        token: user?.token ?? null,
        isAuthenticated: Boolean(user && (user.token || user.id || user.user)),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ======================================================
// HOOK PERSONALIZADO useAuth
// ======================================================
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe utilizarse dentro de AuthProvider");
  }

  return context;
};

export default AuthProvider;