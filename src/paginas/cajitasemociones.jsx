import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Whatsapp from './whatsapp';
import { Text } from './texto';
import ImagenHeroUniforme from './imagenes';

const CLAVE_CARRITO = 'carritoTresCorazones';

const PRODUCTOS = [
  {
    id: '1',
    nombre: '64 Momentos con Dios',
    precioNum: 45000,
    precioTexto: '$90.000',
    imagen: 'img/cajita emociones 3.jpeg'
  },
  {
    id: '2',
    nombre: 'Caja de Esperanza',
    precioNum: 42000,
    precioTexto: '$90.000',
    imagen: 'img/cajita emociones 4.jpeg'
  },
  {
    id: '3',
    nombre: 'Versículos para Cada Día',
    precioNum: 48000,
    precioTexto: '$90.000',
    imagen: 'img/cajitas emociones 1.jpeg'
  }
];

export default function CajitasEmociones() {
  const [cartCount, setCartCount] = useState(0);
  const [addedItems, setAddedItems] = useState({});

  const actualizarContador = () => {
    const carrito = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    setCartCount(totalItems);
  };

  useEffect(() => {
    actualizarContador();
  }, []);

  const agregarAlCarrito = (producto) => {
    let carrito = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
    const existe = carrito.find((item) => item.id === producto.id);

    if (existe) {
      existe.cantidad += 1;
    } else {
      carrito.push({
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precioNum,
        imagen: producto.imagen,
        cantidad: 1
      });
    }

    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
    actualizarContador();

    setAddedItems((prev) => ({ ...prev, [producto.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [producto.id]: false }));
    }, 1000);
  };

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Poppins:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
      />

      <style>{`
        :root {
            --h1-size: 3.2rem;
            --h2-size: 2.6rem;
            --h3-size: 1.15rem;
            --body-size: 1.1rem;
            --small-size: 0.85rem;
            --nav-size: 0.95rem;
        }

        body { 
            background-color: #F4EFE6; 
            font-family: 'Poppins', sans-serif; 
            font-size: var(--body-size); 
            margin: 0; 
            padding: 0; 
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }

        /* HERO Y SECCIONES */
        .hero-boceto-container { 
            display: flex; 
            flex-direction: column; 
            align-items: center; 
            text-align: center; 
            background-color: transparent !important;
            background: none !important;
            border: none !important;
            box-shadow: none !important;
            padding: 40px 20px; 
            padding-top: 100px; 
        }
        
        .hero-boceto-container h1 { 
            font-family: 'Playfair Display', serif; 
            font-size: var(--h1-size); 
            color: #3D334E; 
            margin-bottom: 15px; 
            font-weight: 700; 
        }
        
        .hero-boceto-container p { 
            font-family: 'Poppins', sans-serif; 
            font-size: var(--body-size); 
            color: #6E5A5F; 
            max-width: 600px; 
            font-weight: 300; 
            line-height: 1.6; 
        }
        
        .productos-seccion-titulo { 
            font-family: 'Playfair Display', serif; 
            font-size: var(--h2-size); 
            text-align: center; 
            color: #3D334E; 
            margin: 60px 0 30px 0; 
            text-transform: uppercase; 
            letter-spacing: 1px; 
            font-weight: 700; 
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
        
        /* TARJETAS MEJORADAS Y PROFESIONALES */
        .tarjeta-original { 
            background-color: #ffffff; 
            border-radius: 20px; 
            width: 280px; 
            box-shadow: 0 8px 20px rgba(61, 51, 78, 0.06); 
            display: flex; 
            flex-direction: column; 
            overflow: hidden;
            border: 1px solid #EAE4D9;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .tarjeta-original:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 25px rgba(61, 51, 78, 0.12);
        }

        /* CONTENEDOR DE IMAGEN UNIFORME */
        .contenedor-img-original {
            width: 100%;
            height: 220px;
            background-color: #fcfbfa;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .contenedor-img-original img {
            width: 100%;
            height: 100%;
            object-fit: cover; /* Evita que las fotos se estiren o distorsionen */
            transition: transform 0.4s ease;
        }

        .tarjeta-original:hover .contenedor-img-original img {
            transform: scale(1.04);
        }
        
        /* CUERPO DE LA TARJETA */
        .tarjeta-cuerpo {
            padding: 20px;
            display: flex;
            flex-direction: column;
            flex-grow: 1;
            justify-content: space-between;
        }

        .tarjeta-original h3 { 
            font-family: 'Playfair Display', serif; 
            font-size: var(--h3-size); 
            color: #3D334E; 
            margin: 0 0 15px 0; 
            font-weight: 700; 
            line-height: 1.3;
        }
        
        /* FOOTER DE LA TARJETA (PRECIO Y BOTÓN) */
        .footer-tarjeta {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-top: auto;
            padding-top: 15px;
            border-top: 1px solid #F4EFE6;
        }

        .precio-original { 
            font-family: 'Poppins', sans-serif; 
            font-size: 1.1rem; 
            font-weight: 700; 
            color: #3D334E; 
        }
        
        .btn-carrito-original { 
            background-color: #B29FE4; 
            border: none; 
            width: 42px; 
            height: 42px; 
            border-radius: 12px; 
            color: #ffffff; 
            cursor: pointer; 
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background-color 0.2s ease, transform 0.1s ease;
        }

        .btn-carrito-original:hover {
            background-color: #9d85d6;
        }

        .btn-carrito-original:active {
            transform: scale(0.92);
        }
      `}</style>

      {/* NAVBAR */}
      <Navbar cartCount={cartCount} />

      {/* HERO SECTION */}
      <section className="hero-boceto-container">
        <h1>CAJITAS EMOCIONES</h1>
        <ImagenHeroUniforme src="img/cajita emociones 2.jpeg" alt="Cajita Emociones Destacada" />
        <p>
          Un espacio de oración con 64 tarjetas diseñadas para entregar cada una de tus 9 emociones a
          Dios, encontrando paz en sus versículos, hermosas canciones y reflexiones.
        </p>
        <Text />
      </section>

      {/* MAIN CONTENT */}
      <main>
        <h2 className="productos-seccion-titulo">Modelos Disponibles</h2>
        <section className="grid-productos-boceto">
          {PRODUCTOS.map((prod) => (
            <div
              key={prod.id}
              className="tarjeta-original"
              data-id={prod.id}
              data-nombre={prod.nombre}
              data-precio={prod.precioNum}
            >
              <div className="contenedor-img-original">
                <img src={prod.imagen} alt={prod.nombre} />
              </div>
              
              <div className="tarjeta-cuerpo">
                <h3>{prod.nombre}</h3>
                
                <div className="footer-tarjeta">
                  <span className="precio-original">{prod.precioTexto}</span>
                  <button
                    className="btn-carrito-original btn-agregar-carrito"
                    onClick={() => agregarAlCarrito(prod)}
                    type="button"
                    aria-label="Agregar al carrito"
                  >
                    <i className={`fa-solid ${addedItems[prod.id] ? 'fa-check' : 'fa-cart-shopping'}`}></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* WHATSAPP BUTTON */}
      <Whatsapp />

      {/* FOOTER */}
      <Footer />
    </>
  );
}