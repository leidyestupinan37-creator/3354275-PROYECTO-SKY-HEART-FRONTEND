import { useAuth } from "../../../hooks/useAuth";

export default function HeaderAdmin({ titulo = "Panel Administrativo" }) {
  const { user, logout } = useAuth();

  return (
    <header className="admin-header">
      <div>
        <h2>{titulo}</h2>
        <span>{user?.nombreCompleto || user?.user || "Administrador"}</span>
      </div>
      <button type="button" onClick={logout}>
        Cerrar sesión
      </button>
    </header>
  );
}