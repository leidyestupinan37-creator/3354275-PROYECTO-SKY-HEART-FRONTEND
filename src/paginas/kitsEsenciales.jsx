import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from "../componentes/Navbar";
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";
import { Texto } from "../componentes/texto.jsx";
import Imagenes from "../componentes/imagenes";
import '../styles/kitsEsenciales.css';

export default function KitsEsenciales() {
    const productos = [
        { id: 1, nombre: "Kit Encanto", precio: 110000, agotado: true, imagen: "img/kit agenda y termo.jpeg" },
        { id: 2, nombre: "Kit Navideño", precio: 110000, agotado: false, imagen: "img/kit navideño.jpeg" },
        { id: 3, nombre: "Kit Día de la Madre", precio: 110000, agotado: false, imagen: "img/kit dia de la madre.jpeg" },
        { id: 4, nombre: "Kit Día del Padre", precio: 55000, agotado: false, imagen: "img/kit dia del padre.jpeg" },
    ];

    const [cartCount, setCartCount] = useState(0);
    const [iconStates, setIconStates] = useState({});

    useEffect(() => {
        const c = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
        setCartCount(c.reduce((s, i) => s + parseInt(i.cantidad, 10), 0));

        const handleStorage = () => {
            const updatedCart = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
            setCartCount(updatedCart.reduce((s, i) => s + parseInt(i.cantidad, 10), 0));
        };
        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, []);

    const handleAgregarCarrito = (p) => {
        if (p.agotado) return;
        
        setIconStates(prev => ({ ...prev, [p.id]: 'fa-check' }));
        setTimeout(() => {
            setIconStates(prev => ({ ...prev, [p.id]: 'fa-cart-shopping' }));
        }, 1000);

        let carrito = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
        const index = carrito.findIndex(i => i.id === p.id);

        if (index !== -1) {
            carrito[index] = {
                ...carrito[index],
                cantidad: carrito[index].cantidad + 1
            };
        } else {
            carrito.push({ 
                id: p.id, 
                nombre: p.nombre, 
                precio: parseInt(p.precio, 10), 
                cantidad: 1, 
                imagen: p.imagen 
            });
        }

        localStorage.setItem('carritoTresCorazones', JSON.stringify(carrito));
        setCartCount(carrito.reduce((s, i) => s + parseInt(i.cantidad, 10), 0));
    };

    return (
        <div>
            <style dangerouslySetInnerHTML={{ __html: `
                @import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,700;0,6..96,800;1,6..96,700&family=Poppins:wght@400;500;600&display=swap');

                :root {
                    --color-fondo: #F4EFE6;
                    --color-primario: #3D334E;
                    --color-lila: #B29FE4;
                    --color-texto-suave: #7E738F;
                    --color-dorado: #CBB387;

                    --font-heading: 'Bodoni Moda', 'Playfair Display', serif;
                    --font-body: 'Poppins', 'Inter', sans-serif;
                }

                body { 
                    background-color: var(--color-fondo); 
                    font-family: var(--font-body); 
                    color: var(--color-primario);
                    font-size: 16px; 
                    margin: 0; 
                    padding: 0; 
                    -webkit-font-smoothing: antialiased; 
                    overflow-x: hidden;
                }
                
            
                .hero-boceto-limpio { 
                    display: flex !important; 
                    flex-direction: column !important; 
                    align-items: center !important; 
                    text-align: center !important;
                    max-width: 700px !important; 
                    margin: 110px auto 40px auto !important; 
                    background: transparent !important;
                    background-color: transparent !important;
                    box-shadow: none !important;
                    border: none !important;
                    padding: 0 !important;
                }
                
           

           

                .productos-seccion-titulo { 
                    text-align: center; 
                    color: #3B334A; 
                    margin: 70px 0 35px 0; 
                    text-transform: uppercase; 
                    font-size: 34px; 
                    font-weight: 700;
                    letter-spacing: 3px;
                    font-family: var(--font-heading);
                }
                
                .grid-productos-boceto { 
                    display: grid; 
                    grid-template-columns: repeat(4, 1fr); 
                    gap: 20px; 
                    max-width: 1200px; 
                    margin: 0 auto 60px auto; 
                }
                
                .tarjeta-original { 
                    background-color: #ffffff; 
                    border-radius: 20px; 
                    padding: 18px; 
                    box-shadow: 0 4px 15px rgba(61, 51, 78, 0.03); 
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                }
                
                .contenedor-img-original { 
                    background-color: #F4EFE6; 
                    border-radius: 0; 
                    height: 230px; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    margin-bottom: 12px; 
                    overflow: hidden; 
                    position: relative; 
                }
                
                .contenedor-img-original img { width: 100%; height: 100%; object-fit: cover; border-radius: 0; }
                
                .badge-agotado { 
                    position: absolute; 
                    background-color: rgba(214, 69, 69, 0.9); 
                    color: white; 
                    padding: 5px 12px; 
                    font-weight: bold; 
                    border-radius: 15px; 
                    font-size: 12px;
                    z-index: 2; 
                }
                
                .tarjeta-original h3 { 
                    font-size: 17px; 
                    
                    font-weight: 700;
                    
                }

                .precio-original { 
                    color: #3D334E; 
                    font-size: 16px; 
                    font-weight: 700; 
                }
                
                .btn-carrito-original { 
                    background-color: #B29FE4; 
                    border: none; 
                    width: 40px; 
                    height: 40px; 
                    border-radius: 12px; 
                    color: #ffffff; 
                    cursor: pointer; 
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .tarjeta-original.agotado .btn-carrito-original { 
                    background-color: #D9D4E0 !important; 
                    cursor: not-allowed !important; 
                }
                
                @media (max-width: 992px) {
                    .grid-productos-boceto { grid-template-columns: repeat(2, 1fr); }
                }

                @media (max-width: 768px) {
                    .grid-productos-boceto { grid-template-columns: 1fr; }
                }
            `}} />

            {/* Navbar importado */}
            <Navbar cartCount={cartCount} />

            <div className="page-container">
                <section className="hero-boceto-limpio">
                    <h1 className="hero-titulo-principal">KIT ESENCIALES</h1>
                    
                    {/* Contenedor explícito para asegurar que la imagen se renderice correctamente */}
                    <div style={{ width: '100%', height: '380px', marginBottom: '25px', overflow: 'hidden', borderRadius: '12px' }}>
                        <Imagenes src="img/kit agenda y termo.jpeg" alt="Kit Esenciales" />
                    </div>

                    <div className="hero-texto-descripcion">
                        <Texto>Un conjunto pensado para quienes aman la organización, los detalles bonitos y los momentos con propósito. Ideal para regalar o consentirte.</Texto>
                    </div>
                </section>

                <main className="my-5">
                    <h2 className="productos-seccion-titulo">Modelos Disponibles</h2>
                    <section className="grid-productos-boceto">
                        {productos.map((p) => (
                            <div key={p.id} className={`tarjeta-original ${p.agotado ? 'agotado' : ''}`}>
                                <div className="contenedor-img-original">
                                    {p.agotado && <span className="badge-agotado">AGOTADO</span>}
                                    <img src={p.imagen} alt={p.nombre} />
                                </div>
                                <h3>{p.nombre}</h3>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
                                    <span className="precio-original">${p.precio.toLocaleString('es-CO')}</span>
                                    <button 
                                        className="btn-carrito-original"
                                        onClick={() => handleAgregarCarrito(p)}
                                    >
                                        <i className={`fa-solid ${p.agotado ? 'fa-cart-arrow-down' : (iconStates[p.id] || 'fa-cart-shopping')}`}></i>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </section>
                </main>
            </div>

            <Whatsapp />
            <Footer />
        </div>
    );
}