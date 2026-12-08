import React, { useState, useEffect } from 'react';
import Navbar from "../componentes/Navbar";
import '../styles/contacto.css';
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";

export default function Contacto() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const carrito = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
    const total = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    setCartCount(total);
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

      <Navbar />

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
            <img src="img/logo-removebg-preview.png" alt="Logo Tres Corazones" className="contact-brand-img" />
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
                <i className="fab fa-whatsapp"></i>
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
                <i className="fab fa-instagram"></i>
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
                <i className="fab fa-facebook-f"></i>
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
                <i className="fab fa-tiktok"></i>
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