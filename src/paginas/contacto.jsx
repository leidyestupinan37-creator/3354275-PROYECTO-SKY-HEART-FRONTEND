import React, { useState, useEffect } from 'react';
import Navbar from "../componentes/Navbar";
import '../styles/contacto.css';
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";

import logoPreviewImg from "../assets/logo-removebg-preview.png";

const CLAVE_CARRITO = 'carritoTresCorazones';

export default function Contacto() {
  const [cartCount, setCartCount] = useState(0);

  const actualizarContador = () => {
    const carrito = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
    const total = carrito.reduce((sum, item) => sum + (parseInt(item.cantidad, 10) || 1), 0);
    setCartCount(total);
  };

  useEffect(() => {
    actualizarContador();
    window.addEventListener('storage', actualizarContador);
    return () => window.removeEventListener('storage', actualizarContador);
  }, []);

  return (
    <>
      <style>{`
        body { padding-top: 80px; }

        @keyframes flotar { 
          0% { transform: translateY(0px); } 
          50% { transform: translateY(-15px); } 
          100% { transform: translateY(0px); } 
        }

        .contact-logo-wrapper p {
          font-style: italic;
        }

        .info-card .contacto-icono-circulo {
          width: 40px;
          height: 40px;
          min-width: 40px;
          border-radius: 50%;
          background-color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 2px 6px rgba(61, 51, 78, 0.06);
        }

        .info-card svg {
          display: block;
          flex-shrink: 0;
        }

        .cart-link { position: relative; }
        .cart-count {
          position: absolute;
          top: -8px;
          right: -10px;
          background: #B29FE4;
          color: white;
          border-radius: 50%;
          font-size: 10px;
          width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      <Navbar cartCount={cartCount} />

      {/* --- Encabezado de la Sección --- */}
      <section className="contact-header">
        <h1 className="section-title">Contacto</h1>
        <div className="divider"></div>
        <p className="subtitle">
          ¿Tienes alguna duda o quieres un pedido personalizado? Conéctate con nosotros en nuestras redes oficiales.
        </p>
      </section>

      {/* --- Contenido Principal --- */}
      <main className="contact-container">
        <div className="contact-grid">
          <div className="contact-logo-wrapper">
            <img src={logoPreviewImg} alt="Logo Tres Corazones" className="contact-brand-img" />
            <h3>Tres Corazones</h3>
            <p>Llevando fe, amor y devoción a tu hogar.</p>
          </div>

          <div className="contact-info-wrapper">
            <h3>Nuestros Canales</h3>
            <div className="info-cards">
              <a 
                href="https://wa.me/573332333347?text=Hola%20Tres%20Corazones%E2%99%A5" 
                target="_blank" 
                rel="noreferrer" 
                className="info-card whatsapp-card"
              >
                <span className="contacto-icono-circulo" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.06c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.6-.37.8-.37h.58c.18 0 .43-.07.67.51.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.07.12.07.72-.17 1.4z" />
                  </svg>
                </span>
                <div>
                  <h4>WhatsApp Asesoría</h4>
                  <p>Escríbenos directamente</p>
                </div>
              </a>

              <a 
                href="https://www.instagram.com/trescorazoness_?igsh=MXBibngxczJyZTRrMw==" 
                target="_blank" 
                rel="noreferrer" 
                className="info-card instagram-card"
              >
                <span className="contacto-icono-circulo" aria-hidden="true">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#3D334E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </span>
                <div>
                  <h4>Instagram</h4>
                  <p>@trescorazones.co</p>
                </div>
              </a>

              <a 
                href="https://www.facebook.com/share/192MmNfRfh/" 
                target="_blank" 
                rel="noreferrer" 
                className="info-card facebook-card"
              >
                <span className="contacto-icono-circulo" aria-hidden="true">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="#1877F2">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </span>
                <div>
                  <h4>Facebook</h4>
                  <p>Tres Corazones Fe</p>
                </div>
              </a>

              <a 
                href="https://www.tiktok.com/@trescorazoness_?_r=1&_t=ZS-96uXAfHb80i" 
                target="_blank" 
                rel="noreferrer" 
                className="info-card tiktok-card"
              >
                <span className="contacto-icono-circulo" aria-hidden="true">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="#111111">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </span>
                <div>
                  <h4>TikTok</h4>
                  <p>@trescorazones</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </main>

      <Whatsapp />
      <Footer />
    </>
  );
}