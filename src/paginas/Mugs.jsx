import React, { useState, useEffect } from 'react';
import Navbar from "../componentes/Navbar";
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";
import { Texto } from "../componentes/texto.jsx";
import Tarjetas from "../componentes/tarjetas";
import '../styles/Mugs.css';

export default function Mugs() {
  const [contadorCarrito, setContadorCarrito] = useState(0);
  const [botonesExito, setBotonesExito] = useState({});

  const productos = [
    { id: 1, nombre: 'Mug Amparo', precioTexto: '$35.000', precioNum: 35000, imagen: '/img/mugs transparente.jpeg', cantidad: 1 },
    { id: 2, nombre: 'Mug Promesa', precioTexto: '$35.000', precioNum: 35000, imagen: '/img/mugs rosado.jpeg', cantidad: 1 },
    { id: 3, nombre: 'Mug Linaje', precioTexto: '$35.000', precioNum: 35000, imagen: '/img/mugs azul.jpeg', cantidad: 1 }
  ];

  useEffect(() => {
    const actualizarContador = () => {
      const carrito = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
      setContadorCarrito(carrito.reduce((s, i) => s + parseInt(i.cantidad || 1, 10), 0));
    };

    actualizarContador();
    window.addEventListener('storage', actualizarContador);
    return () => window.removeEventListener('storage', actualizarContador);
  }, []);

  const agregarAlCarrito = (producto) => {
    let carrito = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
    
    // Normalizamos el ID para asegurar coincidencia exacta
    const productoIdStr = String(producto.id);

    let productoItem = { 
      id: productoIdStr, 
      nombre: producto.nombre, 
      precio: Number(producto.precioNum || producto.precio), 
      cantidad: 1, 
      imagen: producto.imagen || producto.img 
    };

    let eItem = carrito.find(i => String(i.id) === productoIdStr);
    
    if (eItem) {
      eItem.cantidad = parseInt(eItem.cantidad, 10) + 1;
    } else {
      carrito.push(productoItem);
    }
    
    localStorage.setItem('carritoTresCorazones', JSON.stringify(carrito));
    
    // Sincronizamos con el navegador y actualizamos el contador global del navbar
    window.dispatchEvent(new Event('storage'));
    setContadorCarrito(carrito.reduce((s, i) => s + parseInt(i.cantidad || 1, 10), 0));

    // Activamos el estado de éxito (el chulo) para este producto específico por 1.5 segundos
    setBotonesExito(prev => ({ ...prev, [producto.id]: true }));
    setTimeout(() => {
      setBotonesExito(prev => ({ ...prev, [producto.id]: false }));
    }, 1500);
  };

  return (
    <>
      <Navbar cartCount={contadorCarrito} />

      <section style={{ textAlign: 'center', margin: '80px 0 20px 0', padding: '0 20px' }}>
        <h1 style={{ 
          fontSize: 'var(--h1-size)', 
          color: 'var(--color-primario)', 
          fontWeight: 700, 
          fontFamily: 'var(--font-heading)',
          textTransform: 'uppercase',
          marginBottom: '25px' 
        }}>
          MUGS
        </h1>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
          <img 
            src="/img/musg imagen recreativa.jpeg" 
            alt="Tres Corazones Mugs" 
            style={{ 
              maxWidth: '450px', 
              width: '100%', 
              height: '350px', 
              objectFit: 'cover', 
              borderRadius: '36px',
              boxShadow: '0 8px 24px rgba(61, 51, 78, 0.05)'
            }} 
          />
        </div>

        <Texto style={{
          maxWidth: '600px',
          margin: '0 auto',
          fontSize: 'var(--body-size)',
          color: '#4a4a4a',
          lineHeight: '1.6',
          fontFamily: 'var(--font-body)',
          fontWeight: 300,
          opacity: '0.9'
        }}>
          Acompaña cada momento de oración y reflexión con nuestros mugs artesanales. Un detalle diseñado con amor para llevar mensajes de fe, esperanza y la gracia de Dios a tu mesa cada mañana.
        </Texto>
      </section>

      <div className="contenedor-titulo-seccion" style={{ textAlign: 'center', margin: '40px 0 20px 0' }}>
        <h2 style={{ 
          fontSize: 'var(--h2-size)', 
          color: 'var(--color-primario)', 
          fontWeight: 700, 
          fontFamily: 'var(--font-heading)',
          textTransform: 'uppercase',
          margin: 0 
        }}>
          Modelos Disponibles
        </h2>
      </div>

      <main style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, minmax(0, 280px))',
        justifyContent: 'center',
        gap: '25px',
        maxWidth: '1000px',
        margin: '0 auto 60px auto',
        padding: '0 20px'
      }}>
        {productos.map((p, index) => (
          <Tarjetas 
            key={p.id}
            producto={p}
            index={index}
            activeButtons={botonesExito}
            agregarAlCarrito={agregarAlCarrito}
          />
        ))}
      </main>

      <Whatsapp />
      <Footer />
    </>
  );
}