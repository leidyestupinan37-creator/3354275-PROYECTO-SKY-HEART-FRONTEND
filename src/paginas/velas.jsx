import React, { useState, useEffect } from 'react';
import '../styles/velas.css';
import Navbar from "../componentes/Navbar";
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";

import velaHeroImg from "../assets/Fondo-de-pantalla-velas.png";
import velaSinAroma2Img from "../assets/vela-sin-aroma-2.jpeg";
import velaSinAroma3Img from "../assets/vela-sin-aroma-3.jpeg";
import velaSinAroma1Img from "../assets/Velas-sin-aroma-1.jpeg";
import velaPesebre2Img from "../assets/vela-con-pesebre-2.jpeg";
import velaPesebre1Img from "../assets/vela-con-pesebre-1.jpeg";
import velaMangoImg from "../assets/vela-con-aroma-de-mango.jpeg";

const CLAVE_CARRITO = 'carritoTresCorazones';

export default function VelasPage() {
  const [cartCount, setCartCount] = useState(0);
  const [buttonStates, setButtonStates] = useState({});

  const productos = [
    { id: 2, nombre: "Vela Arcángel Custodio", precio: 40000, imagen: velaSinAroma2Img },
    { id: 3, nombre: "Vela Devoción Mariana", precio: 40000, imagen: velaSinAroma3Img },
    { id: 5, nombre: "Vela Destello de Belén", precio: 40000, imagen: velaSinAroma1Img },
    { id: 6, nombre: "Vela Calidez del Bosque", precio: 40000, imagen: velaPesebre2Img },
    { id: 7, nombre: "Vela Luz de Providencia", precio: 40000, imagen: velaPesebre1Img },
    { id: 8, nombre: "Vela Sagrada Familia", precio: 40000, imagen: velaMangoImg }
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

  const agregarAlCarrito = (id, nombre, precio, imagenSrc) => {
    let carrito = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
    const existe = carrito.find(item => String(item.id) === String(id));
    
    if (existe) {
      existe.cantidad = (parseInt(existe.cantidad, 10) || 1) + 1;
    } else {
      carrito.push({ id: String(id), nombre, precio: parseInt(precio, 10), imagen: imagenSrc, cantidad: 1 });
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

        body { 
          background-color: var(--color-fondo); 
          font-family: var(--font-body); 
          color: var(--color-primario); 
          margin: 0; 
          padding: 0; 
          font-size: var(--body-size); 
        }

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

        .hero-bloque-imagen { 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          width: 100%; 
          height: 500px; 
          overflow: hidden; 
          border-radius: 0px; 
          box-shadow: none; 
          margin: 0 auto 25px auto; 
          border: none;
          background-color: transparent;
        }
        
        .logo-central-original { 
          width: 100%; 
          height: 100%; 
          object-fit: cover; 
          border-radius: 0px;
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
          border-radius: 0px; 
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
          border-radius: 0px; 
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
          border-radius: 0px;
          transition: transform 0.4s ease; 
        }

        .tarjeta-original:hover .contenedor-img-original img { 
          transform: scale(1.06); 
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
          border-radius: 0px; 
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

      {/* SECCIÓN HERO */}
      <section className="hero-boceto-container">
        <h1>VELAS</h1>
        
        <div className="hero-bloque-imagen">
          <img src={velaHeroImg} alt="Velas Tres Corazones" className="logo-central-original" />
        </div>

        <div className="hero-texto">
          <p>Hay momentos en el día que merecen convertirse en un santuario de paz. Nuestras velas están creadas para ser el inicio de ese espacio sagrado: un destello que ilumina tus oraciones, calma los pensamientos del día y perfuma tu hogar con notas de serenidad.</p>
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
                className="tarjeta-original" 
                data-id={p.id}
              >
                <div className="contenedor-img-original">
                  <img src={p.imagen} alt={p.nombre} />
                </div>
                <h3>{p.nombre}</h3>
                <div className="footer-tarjeta">
                  <span className="precio-original">${p.precio.toLocaleString('es-CO')}</span>
                  <button 
                    type="button"
                    aria-label={`Agregar ${p.nombre} al carrito`}
                    className={`btn-carrito-original ${tieneChulo ? 'btn-carrito-exito' : ''}`}
                    onClick={() => agregarAlCarrito(p.id, p.nombre, p.precio, p.imagen)}
                  >
                    {tieneChulo ? (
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