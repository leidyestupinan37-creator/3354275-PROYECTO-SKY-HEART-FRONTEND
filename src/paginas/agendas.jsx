import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Navbar from "../componentes/Navbar";
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";
import '../styles/agendas.css';

import fondoAgendasImg from '../assets/fondo-de-pantalla-agendas.png';
import agenda1Img from '../assets/agenda-1.jpeg';
import agenda2Img from '../assets/agenda-2.jpeg';

const CLAVE_CARRITO = 'carritoTresCorazones';

function Agendas() {
  const [cartCount, setCartCount] = useState(0);
  const [buttonStates, setButtonStates] = useState({});

  const productos = [
    { id: '1', nombre: 'Agenda Gratitud', precio: 55000, agotado: true, imagen: agenda1Img },
    { id: '2', nombre: 'Agenda Devocional', precio: 55000, agotado: false, imagen: agenda2Img },
  ];

  const actualizarContador = () => {
    const carrito = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
    const totalItems = carrito.reduce((sum, item) => sum + (parseInt(item.cantidad, 10) || 1), 0);
    setCartCount(totalItems);
  };

  useEffect(() => {
    actualizarContador();
    window.addEventListener('storage', actualizarContador);
    return () => window.removeEventListener('storage', actualizarContador);
  }, []);

  const agregarAlCarrito = (id, nombre, precio, imagenSrc, agotado) => {
    if (agotado) return;

    let carrito = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
    const existe = carrito.find(item => String(item.id) === String(id));

    if (existe) {
      existe.cantidad = (parseInt(existe.cantidad, 10) || 1) + 1;
    } else {
      carrito.push({
        id: String(id),
        nombre,
        precio: parseInt(precio, 10),
        imagen: imagenSrc,
        cantidad: 1
      });
    }

    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
    window.dispatchEvent(new Event('storage'));
    actualizarContador();

    setButtonStates(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setButtonStates(prev => ({ ...prev, [id]: false }));
    }, 1000);
  };

  return (
    <div>
      <style>{`
        :root {
          --color-fondo: #F4EFE6;
          --color-primario: #3D334E;
          --color-lila: #B29FE4;
          --color-texto-suave: #7E738F;
          --color-dorado: #CBB387;
          --h1-size: 3.2rem;
          --h2-size: 2.6rem;
          --h3-size: 1.15rem;
          --body-size: 1.1rem;
          --font-heading: 'Playfair Display', serif;
          --font-body: 'Poppins', sans-serif;
        }

        body { background-color: var(--color-fondo); font-family: var(--font-body); color: var(--color-primario); margin: 0; padding: 0; font-size: var(--body-size); }

        .hero-boceto-container { 
          display: flex; 
          flex-direction: column; 
          align-items: center; 
          text-align: center; 
          background-color: transparent !important; 
          background: none !important;
          border: none !important;
          box-shadow: none !important;
          padding: 50px 20px; 
          padding-top: 130px; 
          max-width: 900px;
          margin: 0 auto;
        }

        .hero-boceto-container h1 { 
          font-family: var(--font-heading); 
          font-size: var(--h1-size); 
          color: var(--color-primario); 
          margin-bottom: 25px; 
          font-weight: 700; 
        }

        /* CONTENEDOR DE LA IMAGEN LIMPIO SIN MARCOS NI BORDES */
        .hero-bloque-imagen { 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            width: 100%; 
            height: 500px; 
            overflow: hidden; 
            border-radius: 16px; 
            box-shadow: none; 
            margin: 0 auto 25px auto; 
            border: none;
            background-color: transparent;
        }
        
        .logo-central-original { 
            width: 100%; 
            height: 100%; 
            object-fit: cover; 
            border-radius: 16px;
        }

        .hero-texto { 
          max-width: 750px; 
          text-align: center; 
          margin: 25px auto 0 auto; 
        }

        .hero-texto p { 
          font-family: var(--font-body); 
          font-size: var(--body-size); 
          color: var(--color-texto-suave); 
          margin: 0; 
          line-height: 1.6; 
          font-weight: 300; 
        }

        .productos-seccion-titulo { 
          font-family: var(--font-heading); 
          text-align: center; 
          color: var(--color-primario); 
          font-size: var(--h2-size); 
          margin: 60px 0 30px 0; 
          letter-spacing: 1px; 
          font-weight: 700; 
          text-transform: uppercase;
        }

        .grid-productos-boceto { 
          display: flex; 
          flex-wrap: wrap; 
          justify-content: center; 
          gap: 30px; 
          max-width: 1200px; 
          margin: 0 auto 60px auto; 
          padding: 0 20px; 
        }

        .tarjeta-original { 
          background-color: #ffffff; 
          border-radius: 25px; 
          padding: 25px; 
          width: calc(25% - 23px); 
          min-width: 250px; 
          box-shadow: 0 8px 20px rgba(61, 51, 78, 0.03); 
          text-align: center; 
          display: flex; 
          flex-direction: column; 
          border: none;
          transition: box-shadow 0.3s ease; 
        }

        .tarjeta-original:hover { 
          box-shadow: 0 15px 30px rgba(61, 51, 78, 0.1); 
        }

        .contenedor-img-original { 
          background-color: var(--color-fondo); 
          border-radius: 20px; 
          height: 240px; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          margin-bottom: 15px; 
          overflow: hidden; 
          width: 100%; 
          position: relative;
        }

        .contenedor-img-original img { 
          width: 100%; 
          height: 100%; 
          object-fit: cover; 
          transition: transform 0.4s ease; 
        }

        .tarjeta-original:hover .contenedor-img-original img { 
          transform: scale(1.06); 
        }

        .badge-agotado {
          position: absolute;
          top: 12px;
          left: 12px;
          background-color: rgba(61, 51, 78, 0.85);
          color: #ffffff;
          padding: 5px 12px;
          font-size: 0.75rem;
          font-weight: bold;
          border-radius: 8px;
          letter-spacing: 1px;
          z-index: 2;
          text-transform: uppercase;
        }

        .tarjeta-original h3 { 
          font-family: var(--font-heading); 
          font-size: var(--h3-size); 
          color: var(--color-primario); 
          margin: 10px 0 15px 0; 
          font-weight: 700; 
        }

        .footer-tarjeta { 
          display: flex; 
          justify-content: space-between; 
          align-items: center; 
          margin-top: auto; 
          width: 100%; 
        }

        .precio-original { 
          font-family: var(--font-body); 
          font-weight: 600; 
          color: var(--color-primario); 
          font-size: var(--body-size); 
        }

        .btn-carrito-original { 
          background-color: var(--color-lila); 
          border: none; 
          width: 42px; 
          height: 42px; 
          border-radius: 14px; 
          color: #ffffff; 
          cursor: pointer; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          transition: background-color 0.3s ease; 
        }

        .btn-carrito-exito { 
          background-color: var(--color-texto-suave) !important; 
        }

        .tarjeta-original.agotado .btn-carrito-original {
          background-color: #D9D4E0 !important;
          cursor: not-allowed !important;
        }

        @media (max-width: 992px) {
          .tarjeta-original {
            width: calc(33.333% - 20px);
          }
        }

        @media (max-width: 768px) {
          .tarjeta-original {
            width: calc(50% - 15px);
          }
        }

        @media (max-width: 480px) {
          .tarjeta-original {
            width: 100%;
          }
        }
      `}</style>

      {/* COMPONENTE NAVBAR */}
      <Navbar cartCount={cartCount} />

      {/* SECCIÓN HERO CON LA IMAGEN LARGA SIN MARCO */}
      <section className="hero-boceto-container">
        <h1>AGENDAS</h1>
        
        <div className="hero-bloque-imagen">
            <img src={fondoAgendasImg} alt="Agenda" className="logo-central-original" />
        </div>

        <div className="hero-texto">
          <p>Una agenda diseñada para ayudarte a valorar cada momento especial. Registra tus pensamientos, metas y agradecimientos diarios mientras construyes hábitos positivos que transforman tu vida.</p>
        </div>
      </section>

      {/* SECCIÓN DE PRODUCTOS */}
      <main>
        <h2 className="productos-seccion-titulo">Modelos Disponibles</h2>
        <section className="grid-productos-boceto">
          {productos.map(p => {
            const tieneChulo = Boolean(buttonStates[p.id]);

            return (
              <div 
                key={p.id} 
                className={`tarjeta-original ${p.agotado ? 'agotado' : ''}`} 
                data-id={p.id}
              >
                <div className="contenedor-img-original">
                  {p.agotado && <span className="badge-agotado">AGOTADO</span>}
                  <img src={p.imagen} alt={p.nombre} />
                </div>
                <h3>{p.nombre}</h3>
                <div className="footer-tarjeta">
                  <span className="precio-original">${p.precio.toLocaleString('es-CO')}</span>
                  <button 
                    type="button"
                    disabled={p.agotado}
                    aria-label={p.agotado ? `${p.nombre} agotado` : `Agregar ${p.nombre} al carrito`}
                    className={`btn-carrito-original ${p.agotado ? '' : 'btn-agregar-carrito'} ${tieneChulo ? 'btn-carrito-exito' : ''}`}
                    onClick={() => agregarAlCarrito(p.id, p.nombre, p.precio, p.imagen, p.agotado)}
                  >
                    {p.agotado ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        <line x1="12" y1="8" x2="12" y2="14" />
                        <polyline points="9 11 12 14 15 11" />
                      </svg>
                    ) : tieneChulo ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      </main>

      {/* COMPONENTE WHATSAPP */}
      <Whatsapp />

      {/* COMPONENTE FOOTER */}
      <Footer />
    </div>
  );
}

export default Agendas;