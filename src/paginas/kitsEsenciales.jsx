import React, { useState, useEffect } from 'react';
import Navbar from "../componentes/Navbar";
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";
import { Texto } from "../componentes/texto.jsx";
import Imagenes from "../componentes/imagenes";
import '../styles/kitsEsenciales.css';

import kitAgendaTermoImg from "../assets/kit-agenda-y-termo.jpeg";
import kitNavidenoImg from "../assets/kit-navideño.jpeg";
import kitDiaMadreImg from "../assets/kit-dia-de-la-madre.jpeg";
import kitDiaPadreImg from "../assets/kit-dia-del-padre.jpeg";

const CLAVE_CARRITO = 'carritoTresCorazones';

export default function KitsEsenciales() {
    const productos = [
        { id: 1, nombre: "Kit Encanto", precio: 110000, agotado: true, imagen: kitAgendaTermoImg },
        { id: 2, nombre: "Kit Navideño", precio: 110000, agotado: false, imagen: kitNavidenoImg },
        { id: 3, nombre: "Kit Día de la Madre", precio: 110000, agotado: false, imagen: kitDiaMadreImg },
        { id: 4, nombre: "Kit Día del Padre", precio: 55000, agotado: false, imagen: kitDiaPadreImg },
    ];

    const [cartCount, setCartCount] = useState(0);
    const [chuloActivo, setChuloActivo] = useState({});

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

    const handleAgregarCarrito = (p) => {
        if (p.agotado) return;

        let carrito = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
        const idStr = String(p.id);
        const index = carrito.findIndex(item => String(item.id) === idStr);

        if (index !== -1) {
            carrito[index] = {
                ...carrito[index],
                cantidad: (parseInt(carrito[index].cantidad, 10) || 1) + 1
            };
        } else {
            carrito.push({
                id: idStr,
                nombre: p.nombre,
                precio: Number(p.precio),
                cantidad: 1,
                imagen: p.imagen
            });
        }

        localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
        window.dispatchEvent(new Event('storage'));
        actualizarContador();

        // Pone el chulo en este producto
        setChuloActivo(prev => ({ ...prev, [p.id]: true }));

        setTimeout(() => {
            setChuloActivo(prev => ({ ...prev, [p.id]: false }));
        }, 1200);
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
                    border-radius: 0px; 
                    padding: 18px; 
                    box-shadow: 0 4px 15px rgba(61, 51, 78, 0.03); 
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                }
                
                .contenedor-img-original { 
                    background-color: #F4EFE6; 
                    border-radius: 0px; 
                    height: 230px; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    margin-bottom: 12px; 
                    overflow: hidden; 
                    position: relative; 
                }
                
                .contenedor-img-original img { width: 100%; height: 100%; object-fit: cover; border-radius: 0px; }
                
                .badge-agotado { 
                    position: absolute; 
                    background-color: rgba(214, 69, 69, 0.9); 
                    color: white; 
                    padding: 5px 12px; 
                    font-weight: bold; 
                    border-radius: 0px; 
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
                    border-radius: 0px; 
                    color: #ffffff; 
                    cursor: pointer; 
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: background-color 0.2s ease, transform 0.1s ease;
                }

                .btn-carrito-original:hover:not(:disabled) {
                    background-color: #9d85d6;
                }

                .btn-carrito-original:active:not(:disabled) {
                    transform: scale(0.94);
                }

                .btn-carrito-original.chulo-activo {
                    background-color: #7E738F !important;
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

            <Navbar cartCount={cartCount} />

            <div className="page-container">
                <section className="hero-boceto-limpio">
                    <h1 className="hero-titulo-principal">KIT ESENCIALES</h1>
                    
                    <div style={{ width: '100%', height: '380px', marginBottom: '25px', overflow: 'hidden', borderRadius: '0px' }}>
                        <Imagenes src={kitAgendaTermoImg} alt="Kit Esenciales" />
                    </div>

                    <div className="hero-texto-descripcion">
                        <Texto>Un conjunto pensado para quienes aman la organización, los detalles bonitos y los momentos con propósito. Ideal para regalar o consentirte.</Texto>
                    </div>
                </section>

                <main className="my-5">
                    <h2 className="productos-seccion-titulo">Modelos Disponibles</h2>
                    <section className="grid-productos-boceto">
                        {productos.map((p) => {
                            const tieneChulo = Boolean(chuloActivo[p.id]);

                            return (
                                <div key={p.id} className={`tarjeta-original ${p.agotado ? 'agotado' : ''}`}>
                                    <div className="contenedor-img-original">
                                        {p.agotado && <span className="badge-agotado">AGOTADO</span>}
                                        <img src={p.imagen} alt={p.nombre} />
                                    </div>
                                    <h3>{p.nombre}</h3>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
                                        <span className="precio-original">${p.precio.toLocaleString('es-CO')}</span>
                                        <button 
                                            className={`btn-carrito-original ${tieneChulo ? 'chulo-activo' : ''}`}
                                            onClick={() => handleAgregarCarrito(p)}
                                            disabled={p.agotado}
                                            type="button"
                                            aria-label={p.agotado ? `${p.nombre} agotado` : `Agregar ${p.nombre} al carrito`}
                                        >
                                            {p.agotado ? (
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                                    <circle cx="9" cy="21" r="1" />
                                                    <circle cx="20" cy="21" r="1" />
                                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                                    <line x1="12" y1="8" x2="12" y2="14" />
                                                    <polyline points="9 11 12 14 15 11" />
                                                </svg>
                                            ) : tieneChulo ? (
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
            </div>

            <Whatsapp />
            <Footer />
        </div>
    );
}