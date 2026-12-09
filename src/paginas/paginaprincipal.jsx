import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/paginaprincipal.css';
import Navbar from '../componentes/Navbar';
import Whatsapp from '../componentes/whatsapp';
import Footer from '../componentes/Footer';

import imagen2Img from '../assets/imagen-2.png';
import imagenJesusImg from '../assets/IMAGEN-JESUS-ANUNCIOS.jpeg';
import logoPreviewImg from '../assets/logo-removebg-preview.png';

import cajitaEmocionesImg from '../assets/cajita-emociones-3.jpeg';
import termoImg from '../assets/termo-azul.jpeg';
import agendaImg from '../assets/agenda-1.jpeg';
import manillaImg from '../assets/manilla-fondo.png';
import crocheImg from '../assets/croche-Jose.jpeg';
import mugsImg from '../assets/mugs-rosado.jpeg';
import planificadorImg from '../assets/planificadora-2.jpeg';
import velaImg from '../assets/vela-con-pesebre-1.jpeg';
import toteImg from '../assets/tote-bags-2.jpeg';
import kitNavidenoImg from '../assets/kit-navideño.jpeg';

const IMAGENES_HERO = [
  { src: imagen2Img, alt: 'Productos católicos Tres Corazones' },
  { src: imagenJesusImg, alt: 'Imagen de Jesús Tres Corazones' },
  { src: logoPreviewImg, alt: 'Logo Tres Corazones' },
];

const PRODUCTOS = [
  { to: '/cajitasemociones', img: cajitaEmocionesImg, alt: 'Cajitas Emociones', titulo: 'Cajitas Emociones' },
  { to: '/termos', img: termoImg, alt: 'Termos', titulo: 'Termos' },
  { to: '/agendas', img: agendaImg, alt: 'Agendas', titulo: 'Agendas' },
  { to: '/manillas', img: manillaImg, alt: 'Manillas', titulo: 'Manillas' },
  { to: '/croche', img: crocheImg, alt: 'Croche', titulo: 'Croche' },
  { to: '/mugs', img: mugsImg, alt: 'Mugs', titulo: 'Mugs' },
  { to: '/planificadores', img: planificadorImg, alt: 'Planificadores', titulo: 'Planificadores' },
  { to: '/velas', img: velaImg, alt: 'Velas', titulo: 'Velas' },
  { to: '/totebags', img: toteImg, alt: 'Tote Bags', titulo: 'Tote Bags' },
  { to: '/kitsEsenciales', img: kitNavidenoImg, alt: 'Kits Esenciales', titulo: 'Kits Esenciales' },
];

export default function PaginaPrincipal() {
  const [nombreUsuario, setNombreUsuario] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const usuarioGuardado =
      localStorage.getItem('nombreUsuario') || localStorage.getItem('usuario');
    if (usuarioGuardado && usuarioGuardado.trim()) {
      setNombreUsuario(usuarioGuardado.trim());
    } else {
      setNombreUsuario(null);
    }
  }, []);

  useEffect(() => {
    let swapTimeout;
    let fadeInTimeout;

    const rotarImagenes = () => {
      setIsFading(true);

      swapTimeout = setTimeout(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % IMAGENES_HERO.length);
        fadeInTimeout = setTimeout(() => {
          setIsFading(false);
        }, 70);
      }, 450);
    };

    const sliderInterval = setInterval(rotarImagenes, 4800);

    return () => {
      clearInterval(sliderInterval);
      clearTimeout(swapTimeout);
      clearTimeout(fadeInTimeout);
    };
  }, []);

  const imagenActual = IMAGENES_HERO[currentImageIndex];

  return (
    <>
      <Navbar usuario={nombreUsuario} />

      <div id="inicio"></div>

      <section className="hero-container-flex" style={{ marginTop: '75px' }}>
        <div className="hero-content-left">
          <h1 className="tienda-catolica-titulo animated-text">
            TIENDA DE PRODUCTOS CATÓLICOS
          </h1>
          <a href="#productos" style={{ textDecoration: 'none', display: 'inline-block' }}>
            <button type="button" className="btn-products">
              Ver Productos
            </button>
          </a>
        </div>

        <div className="hero-slider-right">
          <div className="hero-overlay-lila"></div>
          <img
            id="slider-img"
            src={imagenActual.src}
            alt={imagenActual.alt}
            className="hero-slider-img"
            style={{
              opacity: isFading ? 0.28 : 1,
              transform: isFading ? 'scale(1.045)' : 'scale(1.01)',
            }}
          />
        </div>
      </section>

      <section className="history-section">
        <h2 className="section-title">Nuestra Historia</h2>
        <div className="divider"></div>
        <p>
          Tres Corazones representa el amor que nace de Dios y se comparte con los demás.
        </p>
      </section>

      <section className="products-section" id="productos">
        <h2 className="section-title">Nuestros Productos</h2>
        <div className="divider"></div>
        <div className="products-grid">
          {PRODUCTOS.map((producto) => (
            <Link
              key={producto.to}
              to={producto.to}
              style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
            >
              <div className="product-card">
                <img src={producto.img} className="card-logo" alt={producto.alt} />
                <h3>{producto.titulo}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
      <Whatsapp />
    </>
  );
}