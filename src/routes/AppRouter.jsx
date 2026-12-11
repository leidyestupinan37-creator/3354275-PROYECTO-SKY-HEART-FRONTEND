import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import PaginaPrincipal from "../paginas/paginaprincipal.jsx";
import Agendas from "../paginas/agendas.jsx";
import Carrito from "../paginas/carrito.jsx";
import Contacto from "../paginas/contacto.jsx";
import Croche from "../paginas/croche.jsx";
import KitsEsenciales from "../paginas/kitsEsenciales.jsx";
import Login from "../paginas/login.jsx";
import Manillas from "../paginas/manillas.jsx";
import MisPedidos from "../paginas/misPedidos.jsx";
import Mugs from "../paginas/Mugs.jsx";
import OlvidarContrasena from "../paginas/olvidarContraseña.jsx";
import Planificadores from "../paginas/planificadores.jsx";
import Promociones from "../paginas/promociones.jsx";
import Registrarse from "../paginas/registrarse.jsx";
import SeguimientoPedidos from "../paginas/seguimientopedidos.jsx";
import SobreNosotros from "../paginas/sobrenosotros.jsx";
import SolicitarDevoluciones from "../paginas/solicitardevoluciones.jsx";
import Termos from "../paginas/termos.jsx";
import ToteBags from "../paginas/totebags.jsx";
import Velas from "../paginas/velas.jsx";
import CajitasEmociones from "../paginas/cajitasemociones.jsx";
import Ingresos from "../paginas/ingresos.jsx";

function RutaProtegida({ children, rolesPermitidos = [] }) {
  const { isAuthenticated, roles = [] } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (rolesPermitidos.length > 0) {
    const rolesUsuario = roles.map((r) => String(r).trim().toUpperCase());
    const permitido = rolesPermitidos.some((rol) =>
      rolesUsuario.includes(String(rol).trim().toUpperCase())
    );

    if (!permitido) {
      return <Navigate to="/" replace />;
    }
  }

  return children;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PaginaPrincipal />} />
        <Route path="/agendas" element={<Agendas />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/croche" element={<Croche />} />
        <Route path="/KitsEsenciales" element={<KitsEsenciales />} />
        <Route path="/login" element={<Login />} />
        <Route path="/manillas" element={<Manillas />} />
        <Route path="/mispedidos" element={<MisPedidos />} />
        <Route path="/mugs" element={<Mugs />} />
        <Route path="/olvidarcontrasena" element={<OlvidarContrasena />} />
        <Route path="/planificadores" element={<Planificadores />} />
        <Route path="/promociones" element={<Promociones />} />
        <Route path="/registrarse" element={<Registrarse />} />
        <Route path="/seguimientopedidos" element={<SeguimientoPedidos />} />
        <Route path="/sobrenosotros" element={<SobreNosotros />} />
        <Route path="/solicitardevoluciones" element={<SolicitarDevoluciones />} />
        <Route path="/termos" element={<Termos />} />
        <Route path="/totebags" element={<ToteBags />} />
        <Route path="/velas" element={<Velas />} />
        <Route path="/cajitasemociones" element={<CajitasEmociones />} />

        <Route
          path="/admin"
          element={
            <RutaProtegida rolesPermitidos={["ROLE_ADMINISTRADOR"]}>
              <Ingresos />
            </RutaProtegida>
          }
        />

        {/* Descomenta y ajusta estas rutas cuando crees las vistas correspondientes:
        <Route
          path="/bodega"
          element={
            <RutaProtegida rolesPermitidos={["ROLE_BODEGA"]}>
              <PanelBodega />
            </RutaProtegida>
          }
        />
        <Route
          path="/domicilios"
          element={
            <RutaProtegida rolesPermitidos={["ROLE_DOMICILIARIO"]}>
              <PanelDomicilios />
            </RutaProtegida>
          }
        />
        */}

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
