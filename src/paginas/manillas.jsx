import React, { useState, useEffect } from 'react';
import Navbar from "../componentes/Navbar";
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";
import Tarjetas from "../componentes/tarjetas";
import { Texto } from "../componentes/texto.jsx";
import Imagenes from "../componentes/imagenes";

export default function Manillas() {
    const [cartCount, setCartCount] = useState(0);
    const [addedId, setAddedId] = useState(null);

    const productos = [
        { id: 1, nombre: "Manilla Promesa", precio: 50000, imagen: "img/manillas 2 estilos.jpeg" },
        { id: 2, nombre: "Manilla Milagro", precio: 50000, imagen: "img/manillas 4 estilos.jpeg" },
        { id: 3, nombre: "Manilla Celeste", precio: 50000, imagen: "img/manillas 5 estilos.jpeg" },
        { id: 5, nombre: "Manilla Fe o Manilla Cruz", precio: 50000, imagen: "img/manillas otros 5 estilos.jpeg" }
    ];

    const actualizar = () => {
        let c = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
        setCartCount(c.reduce((s, i) => s + parseInt(i.cantidad, 10), 0));
    };

    useEffect(() => {
        actualizar();
    }, []);

    const agregarAlCarrito = (p) => {
        let c = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
        let productoObj = { id: String(p.id), nombre: p.nombre, precio: String(p.precio), cantidad: 1, imagen: p.imagen };
        let eItem = c.find(i => i.id === productoObj.id);
        
        if (eItem) {
            eItem.cantidad++;
        } else {
            c.push(productoObj);
        }
        
        localStorage.setItem('carritoTresCorazones', JSON.stringify(c));
        actualizar();

        setAddedId(p.id);
        setTimeout(() => {
            setAddedId(null);
        }, 1000);
    };

    return (
        <div style={{ backgroundColor: '#F4EFE6', minHeight: '100vh', width: '100vw', maxWidth: '100vw', overflowX: 'hidden', margin: 0, padding: 0, boxSizing: 'border-box' }}>
            <style>{`
                :root {
                    --color-fondo: #F4EFE6;
                    --color-primario: #3D334E;
                    --color-lila: #B29FE4;
                    --color-texto-suave: #7E738F;
                    --color-dorado: #CBB387;
                    --h1-size: 3.2rem;
                    --h2-size: 2.4rem;
                    --h3-size: 1.15rem;
                    --body-size: 1.1rem;
                    --font-heading: 'Playfair Display', serif;
                    --font-body: 'Poppins', sans-serif;
                }

                * { box-sizing: border-box; }
                html, body { background-color: var(--color-fondo); font-family: var(--font-body); font-size: var(--body-size); margin: 0; padding: 0; width: 100vw; max-width: 100vw; overflow-x: hidden; }

                h1 { font-family: var(--font-heading) !important; font-size: var(--h1-size) !important; font-weight: 700; color: var(--color-primario); }
                h2 { font-family: var(--font-heading) !important; font-size: var(--h2-size) !important; font-weight: 700; color: var(--color-primario); letter-spacing: 1px; }
                
                p, .texto-cuerpo {
                    font-family: var(--font-body) !important;
                    font-size: var(--body-size) !important;
                    font-weight: 400 !important;
                }

                .hero-section { display: flex; flex-direction: column; align-items: center; padding-top: 60px; padding-bottom: 40px; width: 100%; }
                .hero-image-container { display: flex; align-items: center; justify-content: center; height: 450px; width: 100%; max-width: 800px; margin: 20px auto; }
                .hero-image-container img { max-width: 100%; max-height: 100%; object-fit: contain; }

                /* Estilo agregado para organizar el grid de productos correctamente */
                .grid-productos {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 2rem;
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 1rem;
                }
            `}</style>

            <Navbar cartCount={cartCount} />

            <section className="hero-section">
                <div className="row g-0 w-100 flex-column align-items-center m-0">
                    <div className="col-12 text-center pt-5 pb-3 px-5">
                        <h1>MANILLAS</h1>
                    </div>
                    <div className="col-12 hero-image-container">
                        <Imagenes src="img/manilla fondo.png" alt="Manillas Tres Corazones" />
                    </div>
                    <div className="col-12 text-center px-4">
                        <Texto style={{ maxWidth: '600px', margin: '0 auto', lineHeight: '1.6', fontWeight: 400 }}>
                            Cada manilla cuenta una historia de fe, amor y esperanza. Descubre diseños únicos creados para acompañarte cada día y recordarte que los pequeños detalles tienen un gran significado. ✨
                        </Texto>
                    </div>
                </div>
            </section>

            <main className="w-100 my-5 py-4 px-2 px-md-4">
                <h2 className="text-center mb-5">MODELOS DISPONIBLES</h2>
                
                <div className="grid-productos" id="contenedor-productos">
                    {productos.map(p => (
                        <Tarjetas 
                            key={p.id} 
                            producto={p} 
                            onAgregarAlCarrito={agregarAlCarrito} 
                            isAdded={addedId === p.id} 
                        />
                    ))}
                </div>
            </main>

            <Whatsapp />

            <div>
                <Footer />
            </div>
        </div>
    );
}