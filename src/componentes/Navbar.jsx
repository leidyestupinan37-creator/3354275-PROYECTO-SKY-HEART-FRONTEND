import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
    const [cartCount, setCartCount] = useState(0);
    const [menuActive, setMenuActive] = useState(false);
    const [usuario, setUsuario] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // 1. Contador del carrito
        const actualizarContador = () => {
            const carrito = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
            const total = carrito.reduce((sum, item) => sum + parseInt(item.cantidad || 0), 0);
            setCartCount(total);
        };

        actualizarContador();
        window.addEventListener('storage', actualizarContador);

        // 2. Leer sesión del usuario / administrador
        const usuarioGuardado = localStorage.getItem('usuarioLogueado');
        if (usuarioGuardado) {
            try {
                setUsuario(JSON.parse(usuarioGuardado));
            } catch (e) {
                // Si por alguna razón está guardado como un texto plano (string) y no como objeto JSON:
                setUsuario({ nombre: usuarioGuardado, rol: 'cliente' });
            }
        } else {
            // Soporte adicional por si guardas el nombre del usuario directamente en otra clave como 'nombreUsuario'
            const nombrePlano = localStorage.getItem('nombreUsuario');
            if (nombrePlano) {
                setUsuario({ nombre: nombrePlano, rol: 'cliente' });
            }
        }

        return () => window.removeEventListener('storage', actualizarContador);
    }, []);

    // Función para cerrar sesión
    const cerrarSesion = () => {
        localStorage.removeItem('usuarioLogueado');
        localStorage.removeItem('nombreUsuario');
        setUsuario(null);
        setMenuActive(false);
        navigate('/');
        window.location.reload(); 
    };

    const toggleMenu = () => setMenuActive(!menuActive);

    const irAlInicio = (e) => {
        if (e) e.preventDefault();
        setMenuActive(false);
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
        navigate('/');
    };

    return (
        <>
            <style>{`
                html, body {
                    margin: 0 !important;
                    padding: 0 !important;
                }
            `}</style>

            <header style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '75px',
                backgroundColor: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 40px',
                margin: 0,
                boxSizing: 'border-box',
                borderBottom: '1px solid rgba(197, 160, 89, 0.2)', 
                boxShadow: '0 4px 15px rgba(61, 51, 78, 0.04)', 
                zIndex: 9999
            }}>
                {/* Contenedor del Logo y Nombre */}
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <a href="/" onClick={irAlInicio} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        textDecoration: 'none',
                        cursor: 'pointer'
                    }}>
                        <img 
                            src="img/logo-removebg-preview.png" 
                            alt="Logo Tres Corazones" 
                            style={{ height: '42px', width: 'auto', objectFit: 'contain' }} 
                        />
                        <span style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: '1.35rem',
                            color: '#C5A059', 
                            fontWeight: 600,
                            whiteSpace: 'nowrap'
                        }}>
                            Tres Corazones
                        </span>
                    </a>
                </div>

                {/* Acciones de la derecha (Carrito y Menú Hamburguesa) */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                    <Link to="/carrito" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        textDecoration: 'none',
                        color: '#3D334E', 
                        fontFamily: "'Poppins', sans-serif",
                        fontSize: '0.95rem',
                        fontWeight: 500,
                        transition: 'color 0.3s ease'
                    }}>
                        <i className="fas fa-shopping-cart" style={{ color: cartCount > 0 ? '#B29FE4' : '#3D334E' }}></i>
                        <span>{cartCount > 0 ? "¡Lleno!" : "Vacío"}</span>
                    </Link>
           
                    <button 
                        aria-label="Abrir menú" 
                        onClick={toggleMenu}
                        style={{
                            background: 'none',
                            border: 'none',
                            fontSize: '22px',
                            color: '#3D334E', 
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '5px',
                            transition: 'color 0.3s ease'
                        }}
                    >
                        <i className={menuActive ? "fas fa-times" : "fas fa-bars"}></i>
                    </button>
                </div>

                {/* Menú desplegable lateral */}
                <nav className={`nav-menu ${menuActive ? 'active' : ''}`} style={{ zIndex: 10000 }}>
                    <a href="/" onClick={irAlInicio} className="active">Inicio</a>
                    <a href="/promociones" onClick={() => setMenuActive(false)}>Promociones</a>
                    <a href="/sobrenosotros" onClick={() => setMenuActive(false)}>Sobre Nosotros</a>
                    
                    {/* "Mis Pedidos" ahora SOLO aparece si hay una sesión iniciada */}
                    {usuario && (
                        <a href="/mispedidos" onClick={() => setMenuActive(false)}>Mis Pedidos</a>
                    )}

                    <a href="/contacto" onClick={() => setMenuActive(false)}>Contacto</a>
                    
                    <hr className="menu-divider" /> 

                    {/* Validación dinámica para Administrador o Cliente */}
                    {usuario ? (
                        <>
                            {usuario.rol === 'admin' ? (
                                <div style={{ padding: '10px 15px', color: '#28a745', fontWeight: 'bold', fontSize: '0.95rem' }}>
                                    HOLA ADMI
                                </div>
                            ) : (
                                <div style={{ padding: '10px 15px', color: '#6D6875', fontWeight: 'bold', fontSize: '0.95rem', textTransform: 'uppercase' }}>
                                    HOLA {usuario.nombre}
                                </div>
                            )}
                            <button 
                                onClick={cerrarSesion} 
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: '#dc3545',
                                    textAlign: 'left',
                                    padding: '10px 15px',
                                    cursor: 'pointer',
                                    fontWeight: '500',
                                    width: '100%',
                                    fontSize: '0.95rem'
                                }}
                            >
                                Cerrar sesión
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" onClick={() => setMenuActive(false)} className="menu-btn-login">Iniciar sesión</Link>
                            <Link to="/registrarse" onClick={() => setMenuActive(false)} className="menu-btn-register">Registrarse</Link>
                        </>
                    )}
                </nav>
            </header>
        </>
    );
}