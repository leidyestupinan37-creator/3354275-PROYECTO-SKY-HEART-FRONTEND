import { useAuth } from "../../../hooks/useAuth";

export default function HeaderDomiciliario({ titulo = "Panel de Domiciliario" }) {
  const { user, logout } = useAuth();

  return (
    <header className="domiciliario-header">
      <div>
        <h2>{titulo}</h2>
        <span>{user?.nombreCompleto || user?.user || "Domiciliario"}</span>
      </div>
      <button type="button" onClick={logout}>
        Cerrar sesión
      </button>
    </header>
  );
}