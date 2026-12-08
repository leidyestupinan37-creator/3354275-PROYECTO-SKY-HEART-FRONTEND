import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from "../componentes/Navbar";
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";
function App() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [detalleAbiertoId, setDetalleAbiertoId] = useState(null);
    const navigate = useNavigate();

    const handleNavLinkClick = (ruta) => {
        setMenuOpen(false);
        navigate(ruta);
    };

    const pedidos = [
        {
            id: "12345",
            estado: "Entregado",
            estiloEstado: { backgroundColor: '#E6F4EA', color: '#137333' },
            icono: "fa-box",
            producto: "Cajita Emociones",
            precio: "$40.000",
            fechaCompra: "12 Junio, 2026",
            metodoPago: "Tarjeta de crédito",
            direccion: "Calle 123 # 45-67, Apto 302, Bogotá",
            subtotal: "$35.000",
            envio: "$5.000",
            total: "$40.000",
            accionSecundaria: { tipo: "devolucion", texto: "Devolución", ruta: "/Solicitardevoluciones" }
        },
        {
            id: "12344",
            estado: "En camino",
            estiloEstado: { backgroundColor: '#FEF7E0', color: '#B06000' },
            icono: "fa-truck",
            producto: "Vela Sagrada Familia",
            precio: "$40.000",
            fechaCompra: "15 Junio, 2026",
            metodoPago: "Efectivo",
            direccion: "Carrera 80 # 20-10, Medellín",
            subtotal: "$35.000",
            envio: "$5.000",
            total: "$40.000",
            accionSecundaria: { tipo: "rastrear", texto: "Rastrear", ruta: "/SeguimientoPedidos" }
        }
    ];

    return (
        <div style={{ backgroundColor: '#F4EFE6', minHeight: '100vh', margin: 0, padding: 0, display: 'flex', flexDirection: 'column' }}>
            <style>{`
                :root {
                    --h1-size: 3.2rem;
                    --body-size: 1.1rem;
                    --small-size: 0.85rem;
                    --nav-size: 0.95rem;

                    --color-fondo: #F4EFE6;
                    --color-primario: #2D2738;
                    --color-lila: #B29FE4;
                    --color-texto-oscuro: #1A1A1A;
                    --color-dorado: #CBB387;
                    --font-heading: 'Playfair Display', serif;
                    --font-body: 'Poppins', sans-serif;
                }

                body { background-color: var(--color-fondo) !important; font-family: var(--font-body); color: var(--color-texto-oscuro); font-size: var(--body-size); margin: 0; padding-top: 90px; }
                
                .navbar-principal-fixed {
                    position: fixed !important;
                    top: 0 !important;
                    left: 0 !important;
                    width: 100vw !important;
                    background: rgba(255, 255, 255, 0.95) !important;
                    backdrop-filter: blur(10px);
                    z-index: 1030;
                    box-sizing: border-box;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.05) !important;
                }

                .offcanvas { width: 280px !important; }
                .brand-text-exacto { color: var(--color-dorado); font-family: var(--font-heading); font-weight: 700; }

                .nav-link-custom { text-decoration: none; color: var(--color-primario); font-family: var(--font-body); font-size: var(--nav-size); letter-spacing: 2px; display: block; margin-bottom: 2.5rem; transition: 0.3s; font-weight: 400; background: none; border: none; padding: 0; text-align: left; cursor: pointer; }
                .nav-link-custom:hover { color: var(--color-lila); }

                .detalle-flotante {
                    position: fixed !important; top: 50% !important; left: 50% !important; transform: translate(-50%, -50%);
                    width: 90% !important; max-width: 450px !important; background: #ffffff !important;
                    z-index: 1055; border-radius: 20px !important; padding: 30px; box-shadow: 0 10px 40px rgba(0,0,0,0.1) !important;
                    color: var(--color-primario);
                    display: none;
                }
                .detalle-flotante.show { display: block; }
                
                .detalle-flotante .btn-close { opacity: 1; }
                .info-label { font-size: var(--small-size); font-weight: 600; color: #4a4a4a; margin-bottom: 5px; }
                .info-value { font-size: 1rem; color: #666; margin-bottom: 20px; }
                .total-line { border-top: 1px solid #eee !important; padding-top: 15px; margin-top: 10px; font-size: 1.1rem; font-weight: 700; color: #000; }

                .contenedor-tarjetas-sueltas {
                    display: flex;
                    flex-direction: row;
                    justify-content: center;
                    gap: 35px;
                    max-width: 1400px;
                    margin: 0 auto;
                    flex-wrap: wrap;
                    padding: 0 20px;
                }

                .pedido-card { 
                    background-color: #ffffff !important; 
                    border-radius: 24px !important; 
                    padding: 40px 50px; 
                    border: none !important; 
                    position: relative; 
                    box-shadow: 0 10px 30px rgba(61, 51, 78, 0.05) !important;
                    width: 620px;
                    flex: 1;
                    min-width: 380px;
                    color: var(--color-texto-oscuro);
                }
                
                .pedido-card::before { content: ""; position: absolute; left: 0; top: 0; width: 6px; height: 100%; background: var(--color-lila); border-top-left-radius: 24px; border-bottom-left-radius: 24px; }
                
                .pedido-card h4, .pedido-card strong {
                    color: var(--color-texto-oscuro) !important;
                }

                .btn-ver { 
                    border: 1px solid var(--color-lila) !important; 
                    color: var(--color-texto-oscuro) !important; 
                    border-radius: 50px; 
                    padding: 12px 25px; 
                    background: transparent !important; 
                    font-weight: 500; 
                }
                .btn-ver:hover { background-color: var(--color-lila) !important; color: white !important; }
                
                .btn-devolucion { 
                    background: none !important;
                    background-color: transparent !important; 
                    color: #A84242 !important; 
                    border: 1px solid #E8B4B4 !important; 
                    border-radius: 50px !important; 
                    padding: 12px 25px !important; 
                    text-decoration: none !important; 
                    display: inline-block !important; 
                    font-weight: 500 !important; 
                    transition: 0.3s !important;
                }
                .btn-devolucion:hover {
                    background-color: #FDF2F2 !important;
                    background: #FDF2F2 !important;
                    color: #7D2323 !important;
                }

                .btn-logout-custom { display: block; text-align: center; background-color: var(--color-lila) !important; color: white !important; border-radius: 50px; padding: 14px 20px; width: 100%; margin-top: 2rem; border: none !important; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; font-size: var(--small-size); box-shadow: 0 4px 15px rgba(178, 159, 228, 0.4) !important; cursor: pointer; }
            `}</style>

            <Navbar />
                 
            <div className={`offcanvas offcanvas-end ${menuOpen ? 'show' : ''}`} tabIndex="-1" id="side-menu" style={{ visibility: menuOpen ? 'visible' : 'hidden' }}>
                <div className="offcanvas-body p-5">
                    <button type="button" className="btn-close mb-5" onClick={() => setMenuOpen(false)}></button>
                    <div className="user-profile mb-5" style={{ display: 'flex', alignItems: 'center', gap: '15px', fontWeight: 600, color: 'var(--color-primario)' }}>
                        <i className="fa-solid fa-user-circle" style={{ fontSize: '2.5rem', color: 'var(--color-dorado)' }}></i>
                        <div className="d-flex flex-column">
                            <span>Hola,</span>
                            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem' }}>Cliente</span>
                        </div>
                    </div>
                    <nav className="mt-4">
                        <button onClick={() => handleNavLinkClick('/')} className="nav-link-custom">INICIO</button>
                        <button onClick={() => handleNavLinkClick('/promociones')} className="nav-link-custom">PROMOCIONES</button>
                        <button onClick={() => handleNavLinkClick('/sobrenosotros')} className="nav-link-custom">SOBRE NOSOTROS</button>
                        <button onClick={() => handleNavLinkClick('/mispedidos')} className="nav-link-custom">MIS PEDIDOS</button>
                        <button onClick={() => handleNavLinkClick('/contacto')} className="nav-link-custom">CONTACTO</button>
                    </nav>
                    <button type="button" className="btn-logout-custom" onClick={() => handleNavLinkClick('/login')}>Cerrar sesión</button>
                </div>
            </div>
            {menuOpen && <div className="offcanvas-backdrop fade show" onClick={() => setMenuOpen(false)}></div>}

            <main style={{ padding: '80px 20px', flex: 1 }}>
                <h1 className="text-center mb-5" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primario)', fontSize: 'var(--h1-size)', fontWeight: 700 }}>
                    Mis Pedidos
                </h1>
                
                <div className="contenedor-tarjetas-sueltas">
                    {pedidos.map((pedido) => {
                        const isOpen = detalleAbiertoId === pedido.id;

                        return (
                            <div className="pedido-card" key={pedido.id}>
                                <span style={{ 
                                    position: 'absolute', 
                                    top: '25px', 
                                    right: '25px', 
                                    fontSize: '0.85rem', 
                                    fontWeight: '700', 
                                    padding: '6px 14px', 
                                    borderRadius: '50px', 
                                    textTransform: 'uppercase', 
                                    letterSpacing: '0.5px',
                                    ...pedido.estiloEstado
                                }}>
                                    {pedido.estado}
                                </span>
                                <h4 className="mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                                    <i className={`fa-solid ${pedido.icono} text-muted me-2`}></i>Pedido #{pedido.id}
                                </h4>
                                <div className="d-flex justify-content-between mb-4" style={{ fontSize: '1.15rem' }}>
                                    <span>{pedido.producto}</span>
                                    <strong>{pedido.precio}</strong>
                                </div>
                                <div className="d-flex gap-3">
                                    <button className="btn btn-ver flex-grow-1" type="button" onClick={() => setDetalleAbiertoId(isOpen ? null : pedido.id)}>
                                        Ver detalle
                                    </button>
                                    <Link to={pedido.accionSecundaria.ruta} className={`flex-grow-1 text-center ${pedido.accionSecundaria.tipo === 'devolucion' ? 'btn btn-devolucion' : 'btn btn-ver text-decoration-none'}`}>
                                        {pedido.accionSecundaria.texto}
                                    </Link>
                                </div>
                                
                                <div className={`detalle-flotante ${isOpen ? 'show' : ''}`}>
                                    <button type="button" className="btn-close ms-auto mb-3" onClick={() => setDetalleAbiertoId(null)}></button>
                                    <h4 className="mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Detalle del Pedido #{pedido.id}</h4>
                                    <div className="row">
                                        <div className="col-6"><div className="info-label">Fecha compra</div><div className="info-value">{pedido.fechaCompra}</div></div>
                                        <div className="col-6"><div className="info-label">Método de pago</div><div className="info-value">{pedido.metodoPago}</div></div>
                                    </div>
                                    <div className="info-label">Dirección de entrega</div>
                                    <div className="info-value mb-4">{pedido.direccion}</div>
                                    <div className="d-flex justify-content-between"><span>Subtotal:</span><span>{pedido.subtotal}</span></div>
                                    <div className="d-flex justify-content-between"><span>Envío:</span><span>{pedido.envio}</span></div>
                                    <div className="d-flex justify-content-between total-line mb-4"><span>Total:</span><span>{pedido.total}</span></div>
                                    
                                    <a href="#factura" onClick={(e) => { e.preventDefault(); alert("Factura generada con éxito"); }} style={{ backgroundColor: '#2D2738', color: '#ffffff', borderRadius: '50px', padding: '14px 20px', fontWeight: 600, width: '100%', textDecoration: 'none', display: 'block', textAlign: 'center', border: 'none', marginBottom: '10px' }}>
                                        <i className="fa-solid fa-file-invoice me-2"></i>Generar Factura
                                    </a>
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