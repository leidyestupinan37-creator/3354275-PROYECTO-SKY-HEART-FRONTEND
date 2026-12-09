  import { useEffect, useState } from "react";
  import { useNavigate, Link } from "react-router-dom";
  import { useAuth } from "../context/AuthContext";
  import { loginUsuario } from "../services/authService";
  import "../styles/login.css";

  const RUTAS_POR_ROL = {
    ROLE_ADMIN: "/admin",
    ROLE_BODEGA: "/bodega",
    ROLE_DOMICILIARIO: "/domiciliarios",
    ROLE_CLIENTE: "/",
  };

  export default function Login() {
    const navigate = useNavigate();
    const { user, login } = useAuth();

    const [formData, setFormData] = useState({
      username: "",
      password: "",
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const redirigirPorRol = (usuario) => {
      const roles = usuario?.roles || [];
      const rolPrincipal = Array.isArray(roles) ? roles[0] : roles;
      const destino = RUTAS_POR_ROL[rolPrincipal] || "/";
      navigate(destino, { replace: true });
    };

    useEffect(() => {
      if (user) {
        redirigirPorRol(user);
      }
    }, [user]);

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      setError("");
      setLoading(true);

      try {
        const respuesta = await loginUsuario(formData);
        login(respuesta);
        redirigirPorRol(respuesta);
      } catch (err) {
        setError(err?.message || "No se pudo iniciar sesión. Revisa tus datos.");
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="login-container">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Iniciar sesión</h2>

          {error && <p className="login-error">{error}</p>}

          <div className="form-group">
            <label htmlFor="username">Usuario o correo</label>
            <input
              id="username"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Ingresando..." : "Ingresar"}
          </button>

          <div className="login-links">
            <Link to="/olvidar-contrasena">¿Olvidaste tu contraseña?</Link>
            <Link to="/registrarse">Crear cuenta</Link>
          </div>
        </form>
      </div>
    );
  }