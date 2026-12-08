import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Navbar from "../componentes/Navbar";
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";
import ImagenHeroUniforme from '../componentes/imagenes';
import '../styles/termos.css';

export default function Termos() {
    const [cartCount, setCartCount] = useState(0);
    const [successButtons, setSuccessButtons] = useState({});

    useEffect(() => {
        const actualizarBadge = () => {
            const carrito = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
            const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
            setCartCount(totalItems);
        };
        actualizarBadge();
    }, []);

    const agregarAlCarrito = (producto, id) => {
        let carrito = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
        const existe = carrito.find((item) => item.id === producto.id);

        if (existe) {
            existe.cantidad += 1;
        } else {
            carrito.push(producto);
        }

        localStorage.setItem('carritoTresCorazones', JSON.stringify(carrito));
        
        const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
        setCartCount(totalItems);

        setSuccessButtons(prev => ({ ...prev, [id]: true }));
        setTimeout(() => {
            setSuccessButtons(prev => ({ ...prev, [id]: false }));
        }, 1500);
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

                body { background-color: var(--color-fondo); font-family: var(--font-body); color: var(--color-primario); margin: 0; padding: 0; font-size: var(--body-size); }
                
                /* HERO LIMPIO SIN CAJA CUADRADA GRISÁCEA Y TODO CENTRADO */
                .hero-boceto-container { 
                    display: flex; 
                    flex-direction: column; 
                    align-items: center; 
                    text-align: center; 
                    background-color: transparent !important; 
                    background: none !important;
                    border: none !important;
                    box-shadow: none !important;
                    padding: 50px 20px; 
                    padding-top: 100px; 
                    max-width: 900px;
                    margin: 0 auto;
                }
                
                .hero-boceto-container h1 { 
                    font-family: var(--font-heading); 
                    font-size: var(--h1-size); 
                    color: var(--color-primario); 
                    margin-bottom: 25px; 
                    font-weight: 700; 
                }

                .hero-texto { 
                    max-width: 750px; 
                    text-align: center; 
                    margin: 0 auto; 
                }
                
                .hero-texto p { 
                    font-family: var(--font-body); 
                    font-size: var(--body-size); 
                    color: var(--color-texto-suave); 
                    margin: 0; 
                    line-height: 1.6; 
                    font-weight: 300; 
                }
                
                .productos-seccion-titulo { 
                    font-family: var(--font-heading); 
                    text-align: center; 
                    color: var(--color-primario); 
                    font-size: var(--h2-size); 
                    margin: 60px 0 30px 0; 
                    letter-spacing: 1px; 
                    font-weight: 700; 
                    text-transform: uppercase;
                }
                
                /* ORGANIZACIÓN DE CUADRADOS DE PRODUCTOS */
                .grid-productos-boceto { 
                    display: flex; 
                    flex-wrap: wrap; 
                    justify-content: center; 
                    gap: 30px; 
                    max-width: 1200px; 
                    margin: 0 auto 60px auto; 
                    padding: 0 20px; 
                }
                
                .tarjeta-original { 
                    background-color: #ffffff; 
                    border-radius: 25px; 
                    padding: 25px; 
                    width: calc(25% - 23px); 
                    min-width: 250px; 
                    box-shadow: 0 8px 20px rgba(61, 51, 78, 0.03); 
                    text-align: center; 
                    display: flex; 
                    flex-direction: column; 
                    border: none;
                    transition: box-shadow 0.3s ease; 
                }
                
                .tarjeta-original:hover { 
                    box-shadow: 0 15px 30px rgba(61, 51, 78, 0.1); 
                }
                
                .contenedor-img-original { 
                    background-color: var(--color-fondo); 
                    border-radius: 20px; 
                    height: 240px; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    margin-bottom: 15px; 
                    overflow: hidden; 
                    width: 100%; 
                    position: relative;
                }
                
                .contenedor-img-original img { 
                    width: 100%; 
                    height: 100%; 
                    object-fit: cover; 
                    transition: transform 0.4s ease; 
                }
                
                .tarjeta-original:hover .contenedor-img-original img { 
                    transform: scale(1.06); 
                }
                
                .tarjeta-original h3 { 
                    font-family: var(--font-heading); 
                    font-size: var(--h3-size); 
                    color: var(--color-primario); 
                    margin: 10px 0 15px 0; 
                    font-weight: 700; 
                }

                .footer-tarjeta { 
                    display: flex; 
                    justify-content: space-between; 
                    align-items: center; 
                    margin-top: auto; 
                    width: 100%; 
                }
                
                .precio-original { 
                    font-family: var(--font-body); 
                    font-weight: 600; 
                    color: var(--color-primario); 
                    font-size: var(--body-size); 
                }

                .btn-carrito-original { 
                    background-color: var(--color-lila); 
                    border: none; 
                    width: 42px; 
                    height: 42px; 
                    border-radius: 14px; 
                    color: #ffffff; 
                    cursor: pointer; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    transition: background-color 0.3s ease; 
                }

                .btn-carrito-exito { 
                    background-color: var(--color-texto-suave) !important; 
                }

                @media (max-width: 992px) {
                    .tarjeta-original {
                        width: calc(33.333% - 20px);
                    }
                }

                @media (max-width: 768px) {
                    .tarjeta-original {
                        width: calc(50% - 15px);
                    }
                }

                @media (max-width: 480px) {
                    .tarjeta-original {
                        width: 100%;
                    }
                }
            `}</style>

            {/* COMPONENTE NAVBAR */}
            <Navbar cartCount={cartCount} />

            {/* SECCIÓN HERO LIMPIA Y CENTRADA CON EL COMPONENTE DE IMAGEN */}
            <section className="hero-boceto-container">
                <h1>Termos</h1>
                
                <ImagenHeroUniforme src="img/termo azul.jpeg" alt="Termo Azul Destacado" />

                <div className="hero-texto">
                    <p>Nuestros termos han sido creados pensando en esos momentos de pausa necesarios en tu rutina. No solo están diseñados para conservar la temperatura ideal de tu café o bebida favorita, sino para acompañarte como un recordatorio constante de tu fe.</p>
                </div>
            </section>

            {/* SECCIÓN DE PRODUCTOS CON CUADRADOS ORGANIZADOS */}
            <main>
                <h2 className="productos-seccion-titulo">Modelos Disponibles</h2>
                <section className="grid-productos-boceto">
                    {[
                        { id: '1', nombre: 'Termo beish', titulo: 'Termo Dulce Refugio', precio: 50000, precioTxt: '$50.000', img: 'img/termo beish.jpeg' },
                        { id: '2', nombre: 'Termo blanco con letras', titulo: 'Termo Triunfo de la Fe', precio: 35000, precioTxt: '$35.000', img: 'img/termo blanco con letras.jpeg' },
                        { id: '3', nombre: 'Mug Linaje', titulo: 'Termo Linaje de Promesa', precio: 50000, precioTxt: '$50.000', img: 'img/termo blanco.jpeg' },
                        { id: '4', nombre: 'Mug Gracia', titulo: 'Termo Gracia Eterna', precio: 50000, precioTxt: '$50.000', img: 'img/termo azul.jpeg' },
                        { id: '5', nombre: 'Mug Devoción', titulo: 'Termo Tres Corazones', precio: 50000, precioTxt: '$50.000', img: 'img/termo gris.jpeg' }
                    ].map(item => (
                        <div
                            key={item.id}
                            className="tarjeta-original"
                            data-id={item.id}
                            data-nombre={item.nombre}
                            data-precio={item.precio}
                        >
                            <div className="contenedor-img-original">
                                <img src={item.img} alt={item.titulo} />
                            </div>
                            <h3>{item.titulo}</h3>
                            <div className="footer-tarjeta">
                                <span className="precio-original">{item.precioTxt}</span>
                                <button 
                                    className={`btn-carrito-original btn-agregar-carrito ${successButtons[item.id] ? 'btn-carrito-exito' : ''}`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        agregarAlCarrito({ id: item.id, nombre: item.nombre, precio: item.precio, imagen: item.img, cantidad: 1 }, item.id);
                                    }}
                                >
                                    <i className={successButtons[item.id] ? "fa-solid fa-check" : "fa-solid fa-cart-shopping"}></i>
                                </button>
                            </div>
                        </div>
                    ))}
                </section>
            </main>

            {/* COMPONENTE WHATSAPP */}
            <Whatsapp />

            {/* COMPONENTE FOOTER */}
            <Footer />
        </div>
    );
}