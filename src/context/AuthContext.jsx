import { createContext, useContext, useState } from "react";

// ======================================================
// CREACIÓN DEL CONTEXTO DE AUTENTICACIÓN - SKY HEART
// ======================================================

export const AuthContext = createContext(null);

const STORAGE_KEY = "user";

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
  const login = (data) => {
    const usuario = {
      id: data.id,
      user: data.user ?? data.email ?? "",
      nombreCompleto: data.nombreCompleto ?? data.nombre ?? "",
      roles: Array.isArray(data.roles)
        ? data.roles
        : data.rol
        ? [data.rol]
        : [],
      token: data.token,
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
    return user?.roles?.includes(rol) ?? false;
  };

  const esAdmin = () => tieneRol("ROLE_ADMIN") || tieneRol("ADMIN");
  const esBodega = () => tieneRol("ROLE_BODEGA") || tieneRol("BODEGA");
  const esDomiciliario = () =>
    tieneRol("ROLE_DOMICILIARIO") || tieneRol("DOMICILIARIO");
  const esCliente = () => tieneRol("ROLE_CLIENTE") || tieneRol("CLIENTE");

  // ======================================================
  // VALORES COMPARTIDOS EN TODA LA APLICACIÓN
  // ======================================================
  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        tieneRol,
        esAdmin,
        esBodega,
        esDomiciliario,
        esCliente,
        token: user?.token ?? null,
        isAuthenticated: Boolean(user?.token),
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