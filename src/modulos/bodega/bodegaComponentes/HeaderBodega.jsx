import { useAuth } from "../../../hooks/useAuth";

export default function HeaderBodega({ titulo = "Control de Bodega" }) {
  const { user, logout } = useAuth();

  return (
    <header className="bodega-header">
      <div>
        <h2>{titulo}</h2>
        <span>{user?.nombreCompleto || user?.user || "Encargado de Bodega"}</span>
      </div>
      <button type="button" onClick={logout}>
        Cerrar sesión
      </button>
    </header>
  );
}