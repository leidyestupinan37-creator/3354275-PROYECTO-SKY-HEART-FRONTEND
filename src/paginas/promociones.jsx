import React, { useState, useEffect } from 'react';
import './promociones.css';
import Navbar from './Navbar';
import Whatsapp from './whatsapp';
import Footer from './Footer';

export default function Promociones() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [cantidadCarrito, setCantidadCarrito] = useState(0);
  const [promociones, setPromociones] = useState([]);
  const [tiempoRestante, setTiempoRestante] = useState((2 * 3600) + (45 * 60));

  useEffect(() => {
    const carritoGuardado = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
    setCantidadCarrito(carritoGuardado.length);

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
      <Navbar/>
      

      {/* MENÚ LATERAL */}
      <div id="menu-lateral" className={`menu-lateral ${menuAbierto ? 'open' : ''}`}>
        <div className="menu-header">
          <button 
            id="btn-cerrar-menu" 
            className="btn-cerrar" 
            aria-label="Cerrar menú"
            onClick={() => setMenuAbierto(false)}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <ul className="menu-links">
          <li><a href="paginaprincipal.html">INICIO</a></li>
          <li><a href="promociones.html" className="active">PROMOCIONES</a></li>
          <li><a href="sobrenosotros.html">SOBRE NOSOTROS</a></li>
          <li><a href="mispedidos.html">MIS PEDIDOS</a></li>
          <li><a href="contacto.html">CONTACTO</a></li>
          <hr className="menu-divisor" />
          <li><a href="login.html">INICIAR SESION</a></li>
        </ul>
        <div className="menu-footer">
          <a href="registrarse.html" className="btn-registrarse" style={{ textDecoration: 'none' }}>Registrarse</a>
        </div>
      </div>

      {/* HEADER IDÉNTICO AL HTML ORIGINAL */}
      <header>
        <div className="logo-container">
          <img src="/img/IMAGEN JESUS ANUNCIOS.jpeg" alt="Detalle Izquierda" className="img-flotante-izq" />
          <img src="/img/logo-removebg-preview.png" alt="Logo Tres Corazones" className="logo-imagen-top" />
          <img src="/img/IMAGEN JESUS ANUNCIOS.jpeg" alt="Detalle Derecha" className="img-flotante-der" />
        </div>
        <p className="subtitle">Descuentos exclusivos de temporada</p>
      </header>

      {/* SECCIÓN DE BENEFICIOS */}
      <section className="beneficios-container">
        <div className="beneficio-mini-card">
          <i className="fa-solid fa-truck-fast"></i>
          <h3>Envío Nacional</h3>
          <p>Gratis por compras mayores a $100k</p>
        </div>
        <div className="beneficio-mini-card">
          <i className="fa-solid fa-gift"></i>
          <h3>Empaque Especial</h3>
          <p>Elegante de regalo</p>
        </div>
        <div className="beneficio-mini-card">
          <i className="fa-solid fa-credit-card"></i>
          <h3>Pago Seguro</h3>
          <p>Recibimos todas las tarjetas</p>
        </div>
      </section>

      {/* CONTENEDOR DE PROMOCIONES */}
      <main className="promo-container" id="contenedor-promos">
        {promociones.length === 0 ? (
          <div className="promo-vacia" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px 0' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: '500' }}>No hay promociones disponibles aún.</h2>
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