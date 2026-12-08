import React, { useState, useEffect } from 'react';
import Navbar from "../componentes/Navbar";
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";
import { Texto } from "../componentes/texto.jsx";
import Imagenes from "../componentes/imagenes";
import Tarjetas from "../componentes/tarjetas";

function App() {
    const [cartCount, setCartCount] = useState(0);
    const [activeButtons, setActiveButtons] = useState({});

    const productos = [
        { id: 1, nombre: "Santa Teresita", precio: 90000, desc: "Patrona de las flores", img: "/img/croche-virgen.jpeg" },
        { id: 2, nombre: "San José", precio: 90000, desc: "Custodio de la familia", img: "/img/croche otro.jpeg" },
        { id: 3, nombre: "San Francisco", precio: 90000, desc: "Amigo de la creación", img: "/img/croche Jose.jpeg" }
    ];

    useEffect(() => {
        const actualizarContador = () => {
            const c = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
            const total = c.reduce((s, i) => s + parseInt(i.cantidad || 1), 0);
            setCartCount(total);
        };
        actualizarContador();
    }, []);

    const agregarAlCarrito = (p) => {
        let c = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
        const productoIdStr = p.id.toString();
        let productoItem = { 
            id: productoIdStr, 
            nombre: p.nombre, 
            precio: p.precio, 
            cantidad: 1, 
            imagen: p.img || p.imagen 
        };
        
        let eItem = c.find(i => i.id === productoIdStr);
        
        if (eItem) {
            eItem.cantidad = parseInt(eItem.cantidad) + 1;
        } else {
            c.push(productoItem);
        }
        
        localStorage.setItem('carritoTresCorazones', JSON.stringify(c));
        
        // Actualizamos el contador del Navbar inmediatamente
        const total = c.reduce((s, i) => s + parseInt(i.cantidad), 0);
        setCartCount(total);

        // Efecto visual en el botón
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
                .cart-badge { position: absolute; top: -10px; right: -12px; background-color: var(--color-lila); color: white; font-size: 11px; font-weight: bold; border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-family: var(--font-body); }
                .hamburger-btn-exacto { font-size: 24px; color: var(--color-primario); border: none; background: transparent; padding: 0; display: flex; align-items: center; }

                .seccion-hero-flex {
                    display: flex;
                    flex-direction: row;
                    align-items: center;
                    justify-content: center;
                    gap: 40px;
                    width: 100%;
                    max-width: 1100px;
                    margin: 0 auto;
                    padding: 0 20px;
                }
            `}</style>

            <Navbar cartCount={cartCount} />

            <section className="container-fluid pt-5 pb-5" style={{ marginTop: '50px' }}>
                <div className="text-center mb-5">
                    <h1 className="text-uppercase" style={{ fontSize: 'var(--h1-size)', fontWeight: 700 }}>CROCHE</h1>
                </div>
                
                <div className="seccion-hero-flex">
                    <div style={{ flex: '1', display: 'flex', justifyContent: 'flex-end' }}>
                        <Imagenes 
                            src="img/fondo de pantalla croche.png" 
                            alt="Tres Corazones" 
                            style={{ width: '100%', maxWidth: '480px', height: 'auto', boxShadow: '0 15px 30px rgba(0,0,0,0.15)', borderRadius: '0px' }} 
                        />
                    </div>
                    <div style={{ flex: '1', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'left' }}>
                        <Texto className="mb-0" style={{ color: '#5A506A', maxWidth: '400px', fontSize: 'var(--body-size)', fontWeight: 300, lineHeight: 1.6, fontFamily: 'var(--font-body)' }}>
                            Tejiendo la fe, puntada a puntada. Encuentra aquí el detalle espiritual que acompaña tu camino y llena tu hogar de bendiciones.
                        </Texto>
                    </div>
                </div>
            </section>

            <main className="container my-5 py-3" style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}>
                <h2 className="text-center text-uppercase mb-5" style={{ fontSize: 'var(--h2-size)', fontWeight: 700 }}>Modelos Disponibles</h2>
                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 px-2 justify-content-center" id="contenedor-productos">
                    {productos.map((p, index) => (
                        <Tarjetas 
                            key={p.id}
                            producto={p}
                            index={index}
                            activeButtons={activeButtons}
                            agregarAlCarrito={agregarAlCarrito}
                        />
                    ))}
                </div>
            </main>

            <Whatsapp />
            <Footer />
        </div>
    );
}

export default App;