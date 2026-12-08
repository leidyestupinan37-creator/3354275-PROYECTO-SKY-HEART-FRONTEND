import React from 'react';

export default function Tarjetas({ producto, index, activeButtons, agregarAlCarrito }) {
    const rutaImagen = producto.imagen || producto.img;
    const precioFinal = producto.precioNum || producto.precio;
    const precioFormateado = producto.precioTexto || `$${(precioFinal || 0).toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
    
    // Verifica si el botón específico de este producto está activo (mostrando el check)
    const estaAgregado = activeButtons && activeButtons[producto.id];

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

                .btn-carrito-original:hover {
                    background-color: #9d85d6;
                }

                .btn-carrito-original:active {
                    transform: scale(0.92);
                }

                .btn-carrito-original i {
                    color: #ffffff !important;
                    font-size: 1rem !important;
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
                            className="btn-carrito-original btn-agregar-carrito"
                            onClick={() => agregarAlCarrito(producto)}
                            type="button"
                            aria-label="Agregar al carrito"
                        >
                            <i className={`fa-solid ${estaAgregado ? 'fa-check' : 'fa-cart-shopping'}`}></i>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}