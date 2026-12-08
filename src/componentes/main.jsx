import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'

import PaginaPrincipal from './paginaprincipal.jsx'
import Agendas from './agendas.jsx'
import Carrito from './carrito.jsx'
import Contacto from './contacto.jsx'
import Croche from './croche.jsx'
import KitsEsenciales from './kitsEsenciales.jsx';
import Login from './login.jsx'
import Manillas from './manillas.jsx'
import MisPedidos from './misPedidos.jsx'
import Mugs from './Mugs.jsx'
import OlvidarContrasena from './olvidarContrasena.jsx' // <--- Cambiado sin eñe y con mayúsculas
import Planificadores from './planificadores.jsx'
import Promociones from './promociones.jsx'
import Registrarse from './registrarse.jsx'
import SeguimientoPedidos from './seguimientopedidos.jsx'
import SobreNosotros from './sobrenosotros.jsx'
import SolicitarDevoluciones from './solicitardevoluciones.jsx'
import Termos from './termos.jsx'
import ToteBags from './totebags.jsx'
import Velas from './velas.jsx'
import CajitasEmociones from './cajitasemociones.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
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
    </Routes>
  </BrowserRouter>
</StrictMode>
)