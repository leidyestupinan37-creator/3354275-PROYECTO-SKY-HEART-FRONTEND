import React, { useState, useEffect } from 'react';
import Navbar from "../componentes/Navbar";
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";
import { Texto } from "../componentes/texto.jsx";
import Imagenes from "../componentes/imagenes";

import crocheHeroImg from "../assets/fondo-de-pantalla-croche.png";
import crocheVirgenImg from "../assets/croche-virgen.jpeg";
import crocheOtroImg from "../assets/croche-otro.jpeg";
import crocheJoseImg from "../assets/croche-Jose.jpeg";

const CLAVE_CARRITO = 'carritoTresCorazones';

function App() {
    const [cartCount, setCartCount] = useState(0);
    const [activeButtons, setActiveButtons] = useState({});

    const productos = [
        { id: 1, nombre: "Santa Teresita", precio: 90000, desc: "Patrona de las flores", img: crocheVirgenImg, imagen: crocheVirgenImg },
        { id: 2, nombre: "San José", precio: 90000, desc: "Custodio de la familia", img: crocheOtroImg, imagen: crocheOtroImg },
        { id: 3, nombre: "San Francisco", precio: 90000, desc: "Amigo de la creación", img: crocheJoseImg, imagen: crocheJoseImg }
    ];

    const actualizarContador = () => {
        const c = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
        const total = c.reduce((s, i) => s + (parseInt(i.cantidad, 10) || 1), 0);
        setCartCount(total);
    };

    useEffect(() => {
        actualizarContador();
        window.addEventListener('storage', actualizarContador);
        return () => window.removeEventListener('storage', actualizarContador);
    }, []);

    const agregarAlCarrito = (p) => {
        if (p.agotado) return;

        let c = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
        const productoIdStr = String(p.id);
        const productoItem = {
            id: productoIdStr,
            nombre: p.nombre,
            precio: Number(p.precio),
            cantidad: 1,
            imagen: p.img || p.imagen
        };

        const eItem = c.find(i => String(i.id) === productoIdStr);

        if (eItem) {
            eItem.cantidad = (parseInt(eItem.cantidad, 10) || 1) + 1;
        } else {
            c.push(productoItem);
        }

        localStorage.setItem(CLAVE_CARRITO, JSON.stringify(c));
        window.dispatchEvent(new Event('storage'));
        actualizarContador();

        setActiveButtons(prev => ({ ...prev, [p.id]: true }));
        setTimeout(() => {
            setActiveButtons(prev => ({ ...prev, [p.id]: false }));
        }, 1000);
    };

    return (
        <div>
            <style>{`
                :root {
                    --color-fondo: #F4EFE6;
                    --color-primario: #3D334E;
                    --color-lila: #B29FE4;
                    --color-texto-suave: #7E738F;
                    --color-dorado: #CBB387;
                    --h1-size: 3.2rem;
                    --h2-size: 2.6rem;
                    --h3-size: 1.15rem;
                    --body-size: 1.1rem;
                    --small-size: 0.85rem;
                    --nav-size: 0.95rem;
                    --font-heading: 'Playfair Display', serif;
                    --font-body: 'Poppins', sans-serif; 
                }

                body { background-color: var(--color-fondo); font-family: var(--font-body); color: var(--color-primario); font-size: var(--body-size); margin: 0; padding: 0; overflow-x: hidden; }
                h1, h2, h3 { font-family: var(--font-heading); }
                
                .brand-text-exacto { color: var(--color-dorado); font-size: 22px; font-weight: 600; font-family: var(--font-heading); }

                .cart-link-exacto { font-size: 24px; color: var(--color-primario); position: relative; display: flex; align-items: center; }
                .cart-badge { position: absolute; top: -10px; right: -12px; background-color: var(--color-lila); color: white; font-size: 11px; font-weight: bold; border-radius: 0px; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-family: var(--font-body); }
                .hamburger-btn-exacto { font-size: 24px; color: var(--color-primario); border: none; background: transparent; padding: 0; display: flex; align-items: center; }

                .seccion-hero-croche-fila {
                    display: flex;
                    flex-direction: row;
                    align-items: center;
                    justify-content: center;
                    gap: 44px;
                    width: 100%;
                    max-width: 1100px;
                    margin: 0 auto;
                    padding: 0 24px;
                    height: auto !important;
                    overflow: visible !important;
                }

                .hero-col-img {
                    flex: 0 0 auto;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }

                .hero-col-img .hero-bloque-imagen {
                    height: auto !important;
                    margin: 0 !important;
                    padding: 0 !important;
                }

                .hero-col-img img,
                .hero-col-img .hero-bloque-imagen img {
                    width: 440px !important;
                    max-width: 90vw !important;
                    height: 440px !important;
                    object-fit: cover !important;
                    border-radius: 0px !important;
                    box-shadow: 0 15px 30px rgba(0,0,0,0.12);
                    display: block !important;
                }

                .hero-col-texto {
                    flex: 1;
                    max-width: 430px;
                    text-align: left;
                    overflow: visible !important;
                    height: auto !important;
                }

                .hero-col-texto p {
                    overflow: visible !important;
                    height: auto !important;
                    max-height: none !important;
                    display: block !important;
                    -webkit-line-clamp: unset !important;
                }

                #contenedor-productos.grid-croche-fila {
                    display: grid !important;
                    grid-template-columns: repeat(3, minmax(260px, 1fr)) !important;
                    gap: 32px !important;
                    width: 100% !important;
                    max-width: 1140px !important;
                    margin: 0 auto !important;
                    padding: 0 20px !important;
                }

                .tarjeta-croche-item {
                    background-color: #ffffff;
                    border-radius: 18px;
                    padding: 20px;
                    box-shadow: 0 8px 24px rgba(61, 51, 78, 0.06);
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    width: 100% !important;
                    min-width: 0 !important;
                    transition: transform 0.25s ease, box-shadow 0.25s ease;
                }

                .tarjeta-croche-item:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 14px 30px rgba(61, 51, 78, 0.11);
                }

                .contenedor-img-croche {
                    width: 100% !important;
                    height: 250px !important;
                    background-color: #F4EFE6;
                    border-radius: 12px;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 18px;
                }

                .contenedor-img-croche img {
                    width: 100% !important;
                    height: 100% !important;
                    max-width: none !important;
                    object-fit: cover !important;
                    display: block !important;
                }

                .titulo-croche-item {
                    font-family: var(--font-heading);
                    font-size: 1.05rem;
                    font-weight: 700;
                    color: var(--color-primario);
                    text-align: left;
                    margin: 0 0 16px 0;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }

                .footer-croche-item {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                    margin-top: auto;
                }

                .precio-croche-item {
                    font-family: var(--font-heading);
                    font-size: 1.05rem;
                    font-weight: 700;
                    color: var(--color-primario);
                    white-space: nowrap;
                }

                .btn-carrito-croche {
                    background-color: var(--color-lila);
                    border: none;
                    width: 38px;
                    height: 38px;
                    min-width: 38px;
                    border-radius: 8px;
                    color: #ffffff;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: background-color 0.2s ease, transform 0.1s ease;
                }

                .btn-carrito-croche:hover:not(:disabled) {
                    background-color: #9e88da;
                }

                .btn-carrito-croche:active:not(:disabled) {
                    transform: scale(0.94);
                }

                .btn-carrito-croche.chulo-activo {
                    background-color: var(--color-texto-suave) !important;
                }

                @media (max-width: 900px) {
                    #contenedor-productos.grid-croche-fila {
                        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
                    }
                }

                @media (max-width: 768px) {
                    .seccion-hero-croche-fila {
                        flex-direction: column;
                        gap: 24px;
                        text-align: center;
                    }

                    .hero-col-img img,
                    .hero-col-img .hero-bloque-imagen img {
                        width: 340px !important;
                        max-width: 92vw !important;
                        height: 340px !important;
                    }

                    .hero-col-texto {
                        max-width: 90%;
                        text-align: center;
                    }
                }

                @media (max-width: 576px) {
                    #contenedor-productos.grid-croche-fila {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>

            <Navbar cartCount={cartCount} />

            <section className="container-fluid pt-4 pb-4" style={{ marginTop: '30px', height: 'auto', overflow: 'visible' }}>
                <div className="text-center mb-5">
                    <h1 className="text-uppercase" style={{ fontSize: 'var(--h1-size)', fontWeight: 700 }}>CROCHE</h1>
                </div>
                
                <div className="seccion-hero-croche-fila">
                    <div className="hero-col-img">
                        <Imagenes 
                            src={crocheHeroImg} 
                            alt="Croché Tres Corazones" 
                        />
                    </div>
                    <div className="hero-col-texto">
                        <Texto className="mb-0" style={{ color: '#5A506A', fontSize: 'var(--body-size)', fontWeight: 300, lineHeight: 1.65, fontFamily: 'var(--font-body)' }}>
                            Tejiendo la fe, puntada a puntada. Encuentra aquí el detalle espiritual que acompaña tu camino y llena tu hogar de bendiciones.
                        </Texto>
                    </div>
                </div>
            </section>

            <main className="container-fluid my-5 py-3" style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}>
                <h2 className="text-center text-uppercase mb-5" style={{ fontSize: 'var(--h2-size)', fontWeight: 700 }}>Modelos Disponibles</h2>
                <div className="grid-croche-fila" id="contenedor-productos">
                    {productos.map((p) => {
                        const tieneChulo = Boolean(activeButtons[p.id]);

                        return (
                            <div
                                key={p.id}
                                className="tarjeta-croche-item"
                                data-id={p.id}
                                data-nombre={p.nombre}
                                data-precio={p.precio}
                            >
                                <div className="contenedor-img-croche">
                                    <img src={p.img || p.imagen} alt={p.nombre} />
                                </div>
                                <h3 className="titulo-croche-item">{p.nombre}</h3>
                                <div className="footer-croche-item">
                                    <span className="precio-croche-item">${Number(p.precio).toLocaleString('es-CO')}</span>
                                    <button
                                        type="button"
                                        aria-label={`Agregar ${p.nombre} al carrito`}
                                        className={`btn-carrito-croche btn-agregar-carrito ${tieneChulo ? 'chulo-activo' : ''}`}
                                        onClick={() => agregarAlCarrito(p)}
                                    >
                                        {tieneChulo ? (
                                            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                        ) : (
                                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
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
                </div>
            </main>

            <Whatsapp />
            <Footer />
        </div>
    );
}

export default App;