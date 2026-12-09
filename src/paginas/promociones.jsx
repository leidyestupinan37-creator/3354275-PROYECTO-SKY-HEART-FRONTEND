import React, { useState, useEffect } from 'react';
import Footer from '../componentes/Footer';
import Navbar from '../componentes/Navbar';
import Whatsapp from '../componentes/whatsapp';
import '../styles/promociones.css';

import imagenJesusImg from '../assets/IMAGEN-JESUS-ANUNCIOS.jpeg';
import logoPreviewImg from '../assets/logo-removebg-preview.png';

export default function Promociones() {
  const [promociones, setPromociones] = useState([]);
  const [tiempoRestante, setTiempoRestante] = useState((2 * 3600) + (45 * 60));

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTiempoRestante((prevTiempo) => {
        if (prevTiempo <= 0) {
          clearInterval(intervalo);
          return 0;
        }
        return prevTiempo - 1;
      });
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  const hrs = Math.floor(tiempoRestante / 3600);
  const mins = Math.floor((tiempoRestante % 3600) / 60);
  const segs = tiempoRestante % 60;

  const formatoHoras = hrs < 10 ? '0' + hrs : hrs;
  const formatoMinutos = mins < 10 ? '0' + mins : mins;
  const formatoSegundos = segs < 10 ? '0' + segs : segs;

  return (
    <>
      <style>{`
        .subtitle {
          color: #C79579 !important;
          text-align: center;
          margin-top: 12px;
          margin-bottom: 36px;
        }

        .beneficios-container {
          display: grid !important;
          grid-template-columns: repeat(3, minmax(220px, 1fr)) !important;
          gap: 24px !important;
          max-width: 980px !important;
          margin: 0 auto 36px auto !important;
          padding: 0 20px !important;
        }

        .beneficio-mini-card {
          background-color: #F7EFE9 !important;
          border: 1px solid #E5D6CC !important;
          border-radius: 14px !important;
          padding: 28px 20px !important;
          text-align: center !important;
          box-shadow: none !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
        }

        .beneficio-mini-card svg {
          display: block !important;
          margin: 0 auto 12px auto !important;
          color: #9D6B6B !important;
        }

        .beneficio-mini-card h3 {
          color: #9D6B6B !important;
          font-family: 'Playfair Display', serif !important;
          font-weight: 700 !important;
          font-size: 1.25rem !important;
          margin: 0 0 8px 0 !important;
        }

        .beneficio-mini-card p {
          color: #8A8194 !important;
          font-family: 'Poppins', sans-serif !important;
          font-size: 0.9rem !important;
          font-weight: 400 !important;
          margin: 0 !important;
          line-height: 1.4 !important;
        }

        #contenedor-promos.promo-container {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          width: 100% !important;
          max-width: 1140px !important;
          margin: 0 auto !important;
          padding: 28px 16px 24px 16px !important;
        }

        .promo-vacia {
          width: 100% !important;
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
          text-align: center !important;
          padding: 20px 0 !important;
        }

        .promo-vacia h2 {
          font-family: 'Playfair Display', serif !important;
          color: #2E263D !important;
          font-size: 1.35rem !important;
          font-weight: 500 !important;
          text-transform: none !important;
          letter-spacing: 0 !important;
          margin: 0 auto !important;
          text-align: center !important;
        }

        .ticker-container {
          width: 100% !important;
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
          padding: 0 20px 28px 20px !important;
          margin: 0 auto !important;
        }

        .ticker-box {
          width: 100% !important;
          max-width: 780px !important;
          background-color: #F9E3E9 !important;
          color: #B87D7B !important;
          border-radius: 14px !important;
          padding: 15px 28px !important;
          text-align: center !important;
          font-family: 'Playfair Display', serif !important;
          font-size: 0.92rem !important;
          font-weight: 500 !important;
          letter-spacing: 0.4px !important;
          margin: 0 auto !important;
          box-shadow: none !important;
        }

        .ticker-box span {
          font-weight: 700 !important;
          color: #9E6868 !important;
        }

        @media (max-width: 768px) {
          .beneficios-container {
            grid-template-columns: 1fr !important;
          }

          .ticker-box {
            font-size: 0.8rem !important;
            padding: 14px 16px !important;
          }
        }
      `}</style>

      <Navbar />

      {/* HEADER DE PROMOCIONES */}
      <header style={{ marginTop: '75px' }}>
        <div className="logo-container">
          <img
            src={imagenJesusImg}
            alt="Detalle Izquierda"
            className="img-flotante-izq"
          />
          <img
            src={logoPreviewImg}
            alt="Logo Tres Corazones"
            className="logo-imagen-top"
          />
          <img
            src={imagenJesusImg}
            alt="Detalle Derecha"
            className="img-flotante-der"
          />
        </div>
        <p className="subtitle">Descuentos exclusivos de temporada</p>
      </header>

      {/* SECCIÓN DE BENEFICIOS */}
      <section className="beneficios-container">
        <div className="beneficio-mini-card">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M1 5.5A1.5 1.5 0 0 1 2.5 4h11A1.5 1.5 0 0 1 15 5.5V7h2.78a1.5 1.5 0 0 1 1.32.79l2.62 4.71c.12.21.18.45.18.7V16.5a1.5 1.5 0 0 1-1.5 1.5h-.68a2.75 2.75 0 0 1-5.34 0H9.72a2.75 2.75 0 0 1-5.34 0H2.5A1.5 1.5 0 0 1 1 16.5v-1.25h4.25a.75.75 0 0 0 0-1.5H1V12h6.25a.75.75 0 0 0 0-1.5H1V8h5.25a.75.75 0 0 0 0-1.5H1V5.5Zm14 3.5v4.5h5.2l-1.95-3.51a.5.5 0 0 0-.44-.26H15V9ZM7.05 17.5a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5Zm10.7 0a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5Z" />
          </svg>
          <h3>Envío Nacional</h3>
          <p>Gratis por compras mayores a $100k</p>
        </div>

        <div className="beneficio-mini-card">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20 7h-2.18A3 3 0 0 0 18 5.5 3.5 3.5 0 0 0 12 3.06 3.5 3.5 0 0 0 6 5.5c0 .54.12 1.05.34 1.5H4a2 2 0 0 0-2 2v2a1 1 0 0 0 1 1h1v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8h1a1 1 0 0 0 1-1V9a2 2 0 0 0-2-2Zm-6.5-1.5A1.5 1.5 0 0 1 15 4a1.5 1.5 0 0 1 0 3h-1.5V5.5Zm-3 0V7H9a1.5 1.5 0 0 1 0-3 1.5 1.5 0 0 1 1.5 1.5ZM11 10v10H6v-8h5v-2Zm7 10h-5V10h5v10Z" />
          </svg>
          <h3>Empaque Especial</h3>
          <p>Elegante de regalo</p>
        </div>

        <div className="beneficio-mini-card">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M3.5 4A2.5 2.5 0 0 0 1 6.5V8h22V6.5A2.5 2.5 0 0 0 20.5 4h-17ZM23 10.5H1v7A2.5 2.5 0 0 0 3.5 20h17a2.5 2.5 0 0 0 2.5-2.5v-7ZM4.5 15h4a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1 0-1.5Zm6.25 0h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1 0-1.5Z" />
          </svg>
          <h3>Pago Seguro</h3>
          <p>Recibimos todas las tarjetas</p>
        </div>
      </section>

      {/* CONTENEDOR DE PROMOCIONES */}
      <main className="promo-container" id="contenedor-promos">
        {promociones.length === 0 ? (
          <div className="promo-vacia">
            <h2>No hay promociones disponibles aún.</h2>
          </div>
        ) : (
          promociones.map((promo, index) => (
            <div className="promo-card" key={index}>
              {/* Tarjetas de promoción */}
            </div>
          ))
        )}
      </main>

      {/* TICKER DE CUENTA REGRESIVA */}
      <div className="ticker-container">
        <div className="ticker-box">
          ⚡ LA SELECCIÓN DE DESCUENTOS TERMINA EN:{' '}
          <span id="horas">{formatoHoras}</span> HORAS :{' '}
          <span id="minutos">{formatoMinutos}</span> MINUTOS :{' '}
          <span id="segundos">{formatoSegundos}</span> SEGUNDOS ⚡
        </div>
      </div>

      <Whatsapp />
      <Footer />
    </>
  );
}