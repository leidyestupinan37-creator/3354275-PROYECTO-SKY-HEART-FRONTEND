import React, { useState } from 'react';

const CLAVE_CARRITO = 'carritoTresCorazones';

export default function Tarjetas({ producto, index, activeButtons, agregarAlCarrito }) {
    const [chuloLocal, setChuloLocal] = useState(false);

    const rutaImagen = producto.imagen || producto.img;
    const precioFinal = producto.precioNum || producto.precio;
    const precioFormateado =
        producto.precioTexto ||
        `$${Number(precioFinal || 0).toLocaleString('es-CO', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        })}`;

    const estaAgotado = Boolean(producto.agotado);
    const estaAgregado = Boolean((activeButtons && activeButtons[producto.id]) || chuloLocal);

    const guardarEnCarritoPorDefecto = () => {
        const carrito = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
        const idStr = String(producto.id);
        const idx = carrito.findIndex((item) => String(item.id) === idStr);

        if (idx !== -1) {
            carrito[idx] = {
                ...carrito[idx],
                cantidad: (parseInt(carrito[idx].cantidad, 10) || 1) + 1,
            };
        } else {
            carrito.push({
                id: idStr,
                nombre: producto.nombre,
                precio: Number(precioFinal || 0),
                cantidad: 1,
                imagen: rutaImagen,
            });
        }

        localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
        window.dispatchEvent(new Event('storage'));
    };

    const handleClick = () => {
        if (estaAgotado) return;

        if (typeof agregarAlCarrito === 'function') {
            agregarAlCarrito(producto);
        } else {
            guardarEnCarritoPorDefecto();
        }

        setChuloLocal(true);
        setTimeout(() => {
            setChuloLocal(false);
        }, 1200);
    };

    return (
        <>
            <style>{`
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

                .contenedor-img-original {
                    width: 100%;
                    height: 220px;
                    background-color: #fcfbfa;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    position: relative;
                }

                .contenedor-img-original img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.4s ease;
                }

                .tarjeta-original:hover .contenedor-img-original img {
                    transform: scale(1.04);
                }
                
                .tarjeta-cuerpo {
                    padding: 20px;
                    display: flex;
                    flex-direction: column;
                    flex-grow: 1;
                    justify-content: space-between;
                }

                .tarjeta-original h3 { 
                    font-family: 'Playfair Display', serif; 
                    font-size: var(--h3-size, 1.15rem); 
                    color: #3D334E; 
                    margin: 0 0 15px 0; 
                    font-weight: 700; 
                    line-height: 1.3;
                }
                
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

                .btn-carrito-original:hover:not(:disabled) {
                    background-color: #9d85d6;
                }

                .btn-carrito-original:active:not(:disabled) {
                    transform: scale(0.92);
                }

                .btn-carrito-original.chulo-activo {
                    background-color: #7E738F !important;
                }

                .btn-carrito-original:disabled {
                    background-color: #D9D4E0;
                    cursor: not-allowed;
                }
            `}</style>

            <div
                className="tarjeta-original"
                data-id={producto.id}
                data-nombre={producto.nombre}
                data-precio={precioFinal}
            >
                <div className="contenedor-img-original">
                    <img src={rutaImagen} alt={producto.nombre} />
                </div>

                <div className="tarjeta-cuerpo">
                    <h3>{producto.nombre}</h3>

                    <div className="footer-tarjeta">
                        <span className="precio-original">{precioFormateado}</span>
                        <button
                            className={`btn-carrito-original btn-agregar-carrito ${estaAgregado ? 'chulo-activo' : ''}`}
                            onClick={handleClick}
                            disabled={estaAgotado}
                            type="button"
                            aria-label={estaAgotado ? `${producto.nombre} agotado` : `Agregar ${producto.nombre} al carrito`}
                        >
                            {estaAgotado ? (
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="9" cy="21" r="1" />
                                    <circle cx="20" cy="21" r="1" />
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                    <line x1="12" y1="8" x2="12" y2="14" />
                                    <polyline points="9 11 12 14 15 11" />
                                </svg>
                            ) : estaAgregado ? (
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
            </div>
        </>
    );
}