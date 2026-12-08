import { Link } from "react-router-dom";
import { useAuth } from "../../../hooks/useAuth";

export default function HeaderCliente() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="cliente-header">
      <Link to="/" className="brand">
        Sky Heart
      </Link>
      <nav>
        <Link to="/">Catálogo</Link>
        {isAuthenticated ? (
          <>
            <span>{user?.nombreCompleto || user?.user || "Cliente"}</span>
            <button type="button" onClick={logout}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link to="/login">Iniciar sesión</Link>
        )}
      </nav>
    </header>
  );
}