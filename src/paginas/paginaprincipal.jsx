import React, { useState, useEffect } from 'react';
import './paginaprincipal.css';
import Navbar from './Navbar';
import Footer from './Footer';
import Whatsapp from './whatsapp';
export default function PaginaPrincipal() {
  // === NUEVO: Estado para obtener el nombre del usuario conectado ===
  const [nombreUsuario, setNombreUsuario] = useState("ADMI");

  useEffect(() => {
    // Aquí buscas el nombre que guardaste al iniciar sesión (ej. localStorage.setItem('nombreUsuario', 'Sammy'))
    const usuarioGuardado = localStorage.getItem('nombreUsuario') || localStorage.getItem('usuario');
    if (usuarioGuardado) {
      setNombreUsuario(usuarioGuardado);
    }
  }, []);
  // =================================================================

  // 1. Estado y lógica del Carrito dinámico con localStorage
  const [cartStatus, setCartStatus] = useState("Vacío");
  const [isFullCart, setIsFullCart] = useState(false);

  useEffect(() => {
    const actualizarEstadoCarrito = () => {
      const data = localStorage.getItem('carritoTresCorazones');
      try {
        const carrito = data ? JSON.parse(data) : [];
        const total = carrito.reduce((sum, item) => sum + (parseInt(item.cantidad) || 0), 0);
        if (total > 0) {
          setCartStatus("¡Lleno!");
          setIsFullCart(true);
        } else {
          setCartStatus("Vacío");
          setIsFullCart(false);
        }
      } catch (e) {
        setCartStatus("Vacío");
        setIsFullCart(false);
      }
    };

    actualizarEstadoCarrito();
    const interval = setInterval(actualizarEstadoCarrito, 500);
    return () => clearInterval(interval);
  }, []);

  // 2. Lógica del Menú Hamburguesa móvil
  const [menuActive, setMenuActive] = useState(false);
  const toggleMenu = () => setMenuActive(!menuActive);

  // Función para volver arriba de forma suave y cerrar el menú móvil si está abierto
  const irAlInicio = (e) => {
    e.preventDefault();
    setMenuActive(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 3. Lógica del Slider de imágenes del Hero
  const misImagenes = [
    "img/IMAGEN JESUS ANUNCIOS.jpeg",
    "img/logo-removebg-preview.png",
    "img/imagen 2.png"
  ];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [sliderAnimStyle, setSliderAnimStyle] = useState({ transform: 'scale(1)', opacity: 1 });

  useEffect(() => {
    const rotarImagenes = () => {
      setSliderAnimStyle({ transform: 'scale(0.95)', opacity: 0.5 });
      setTimeout(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % misImagenes.length);
        setSliderAnimStyle({ transform: 'scale(1.02)', opacity: 1 });
        setTimeout(() => {
          setSliderAnimStyle({ transform: 'scale(1)', opacity: 1 });
        }, 400);
      }, 400);
    };

    const sliderInterval = setInterval(rotarImagenes, 4000);
    return () => clearInterval(sliderInterval);
  }, [misImagenes.length]);

  return (
    <>
      {/* Modificado únicamente para pasarle el nombre al Navbar */}
      <Navbar usuario={nombreUsuario} />

      {/* Identificador de inicio para que el scroll funcione perfectamente */}
      <div id="inicio"></div>

      <section className="hero-container-flex" style={{ marginTop: '25px' }}>
        <div className="hero-content-left">
          <h1 className="tienda-catolica-titulo animated-text">TIENDA DE PRODUCTOS CATÓLICOS</h1>
          <a href="#productos" style={{ textDecoration: 'none', display: 'inline-block' }}>
            <button className="btn-products">Ver Productos</button>
          </a>
        </div>
        <div className="hero-slider-right">
          <div className="hero-overlay-lila"></div>
          <img 
            id="slider-img" 
            src={misImagenes[currentImageIndex]} 
            alt="imagen jesus" 
            width="600" 
            style={{ 
              transition: 'transform 0.8s ease-in-out, opacity 0.8s ease-in-out', 
              transformOrigin: 'center',
              ...sliderAnimStyle
            }} 
          />
        </div>
      </section>

      <section className="history-section">
        <h2 className="section-title">Nuestra Historia</h2>
        <div className="divider"></div>
        <p>Tres Corazones representa el amor que nace de Dios y se comparte con los demás.</p>
      </section>

      <section className="products-section" id="productos">
        <h2 className="section-title">Nuestros Productos</h2>
        <div className="divider"></div>
        <div className="products-grid">
           <a href="/cajitasemociones" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
             <div className="product-card">
               <img src="img/cajita emociones 3.jpeg" className="card-logo" alt="Logo" />
               <h3>Cajitas Emociones</h3>
             </div>
           </a>
           <a href="/termos" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
             <div className="product-card">
               <img src="img/termo azul.jpeg" className="card-logo" alt="Logo" />
               <h3>Termos</h3>
             </div>
           </a>
           <a href="/agendas" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
             <div className="product-card">
               <img src="img/agenda 1.jpeg" className="card-logo" alt="Logo" />
               <h3>Agendas</h3>
             </div>
           </a>
           <a href="/manillas" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
             <div className="product-card">
               <img src="img/manilla fondo.png" className="card-logo" alt="Logo" />
               <h3>Manillas</h3>
             </div>
           </a>
           <a href="/croche" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
             <div className="product-card">
               <img src="img/croche Jose.jpeg" className="card-logo" alt="Logo" />
               <h3>Croche</h3>
             </div>
           </a>
           <a href="/mugs" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
             <div className="product-card">
               <img src="img/mugs rosado.jpeg" className="card-logo" alt="Logo" />
               <h3>Mugs</h3>
             </div>
           </a>
           <a href="/planificadores" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
             <div className="product-card">
               <img src="img/planificadora 2.jpeg" className="card-logo" alt="Logo" />
               <h3>Planificadores</h3>
             </div>
           </a>
           <a href="/velas" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
             <div className="product-card">
               <img src="img/vela con pesebre 1.jpeg" className="card-logo" alt="Logo" />
               <h3>velas</h3>
             </div>
           </a>
           <a href="/totebags" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
             <div className="product-card">
               <img src="img/tote bags 2.jpeg" className="card-logo" alt="Logo" />
               <h3>Tote Bags</h3>
             </div>
           </a>
           <a href="/kitsEsenciales" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
             <div className="product-card">
               <img src="img/kit navideño.jpeg" className="card-logo" alt="Logo" />
               <h3>Kits Esenciales</h3>
             </div>
           </a>
        </div>
      </section>

      <Footer />
      
      {/* Componente de WhatsApp corregido con mayúscula */}
      <Whatsapp />
    </>
  );
}