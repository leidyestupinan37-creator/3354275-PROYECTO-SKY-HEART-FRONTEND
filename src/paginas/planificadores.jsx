import React, { useState, useEffect } from 'react';
import Navbar from "../componentes/Navbar";
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";
import Tarjetas from "../componentes/tarjetas";
import { Texto } from "../componentes/texto.jsx";
import '../styles/planificadores.css';

import planificadorHeroImg from '../assets/planificadora-1.jpeg';
import planificador1Img from '../assets/planificadora-1.jpeg';
import planificador2Img from '../assets/planificadora-2.jpeg';
import planificador3Img from '../assets/planificadora-3.jpeg';

const CLAVE_CARRITO = 'carritoTresCorazones';

export default function Planificadores() {
  const [cartCount, setCartCount] = useState(0);
  const [botonesExito, setBotonesExito] = useState({});

  useEffect(() => {
    actualizarContador();
    window.addEventListener('storage', actualizarContador);
    return () => window.removeEventListener('storage', actualizarContador);
  }, []);

  const actualizarContador = () => {
    const carrito = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
    const totalItems = carrito.reduce((sum, item) => sum + parseInt(item.cantidad || 1, 10), 0);
    setCartCount(totalItems);
  };

  const agregarAlCarrito = (producto) => {
    if (producto.agotado) return;

    let carrito = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
    const productoIdStr = String(producto.id);

    let productoItem = {
      id: productoIdStr,
      nombre: producto.nombre,
      precio: Number(producto.precioNum || producto.precio),
      cantidad: 1,
      imagen: producto.imagen
    };

    const existe = carrito.find(item => String(item.id) === productoIdStr);
    
    if (existe) {
      existe.cantidad = (parseInt(existe.cantidad, 10) || 1) + 1;
    } else {
      carrito.push(productoItem);
    }

    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
    
    window.dispatchEvent(new Event('storage'));
    actualizarContador();

    setBotonesExito(prev => ({ ...prev, [producto.id]: true }));
    setTimeout(() => {
      setBotonesExito(prev => ({ ...prev, [producto.id]: false }));
    }, 1500);
  };

  const productos = [
    {
      id: '1',
      nombre: 'Planificador Bajo Sus Alas',
      precio: 65000,
      precioNum: 65000,
      precioTexto: '$65.000',
      imagen: planificador1Img,
      agotado: false
    },
    {
      id: '2',
      nombre: 'Planificador Huellas de Esperanza',
      precio: 65000,
      precioNum: 65000,
      precioTexto: '$65.000',
      imagen: planificador2Img,
      agotado: false
    },
    {
      id: '3',
      nombre: 'Planificador Abrazada por Su Amor',
      precio: 65000,
      precioNum: 65000,
      precioTexto: '$65.000',
      imagen: planificador3Img,
      agotado: false
    }
  ];

  return (
    <>
      <Navbar cartCount={cartCount} />

      {/* SECCIÓN HERO */}
      <section style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '100px 20px 20px 20px' }}>
        <h1 style={{ 
          fontSize: 'var(--h1-size)', 
          color: '#3d334e', 
          marginBottom: '20px', 
          fontFamily: 'serif', 
          letterSpacing: '2.5px', 
          fontWeight: 'bold',
          textTransform: 'uppercase'
        }}>
          PLANIFICADORES
        </h1>
        
        <div style={{ 
          width: '100%', 
          maxWidth: '500px', 
          aspectRatio: '1 / 1', 
          overflow: 'hidden', 
          borderRadius: '0px', 
          boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
          marginBottom: '25px'
        }}>
          <img 
            src={planificadorHeroImg} 
            alt="Planificadores Tres Corazones" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', borderRadius: '0px' }} 
          />
        </div>

        <Texto style={{ 
          maxWidth: '600px', 
          color: '#555', 
          fontSize: 'var(--body-size)', 
          lineHeight: '1.5',
          fontFamily: 'inherit',
          fontWeight: 'normal',
          margin: '0 auto'
        }}>
          Un espacio creado para organizar tus días, inspirar tus sueños y acompañarte en cada meta que deseas alcanzar.
        </Texto>
      </section>

      {/* SECCIÓN DE PRODUCTOS */}
      <main style={{ paddingBottom: '60px' }}>
        <h2 style={{ 
          textAlign: 'center', 
          fontSize: 'var(--h2-size)', 
          color: '#3d334e', 
          margin: '70px 0 30px 0', 
          fontFamily: 'serif', 
          letterSpacing: '2px',
          fontWeight: 'bold',
          textTransform: 'uppercase'
        }}>
          MODELOS DISPONIBLES
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 280px))',
          justifyContent: 'center',
          gap: '25px',
          maxWidth: '1000px',
          margin: '0 auto',
          padding: '0 20px'
        }}>
          {productos.map((prod, index) => (
            <Tarjetas 
              key={prod.id}
              producto={prod}
              index={index}
              activeButtons={botonesExito}
              agregarAlCarrito={agregarAlCarrito}
            />
          ))}
        </div>
      </main>

      <Whatsapp />
      <Footer />
    </>
  );
}