import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logoImg from '../assets/logo-removebg-preview.png';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const obtenerCarritoTotal = () => {
    try {
        const carrito = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
        return carrito.reduce((sum, item) => sum + (parseInt(item.cantidad, 10) || 0), 0);
    } catch {
        return 0;
    }
};

const normalizarRol = (valorRol) => {
    if (!valorRol) return 'cliente';
    const limpio = String(valorRol).trim().toUpperCase().replace(/^ROLE_/, '');
    if (['ADMIN', 'ADMI', 'ADMINISTRADOR'].includes(limpio)) {
        return 'admin';
    }
    return 'cliente';
};

const resolverUsuario = (usuarioProp) => {
    const usuarioGuardado = localStorage.getItem('usuarioLogueado');
    if (usuarioGuardado) {
        try {
            const parsed = JSON.parse(usuarioGuardado);
            if (parsed && typeof parsed === 'object') {
                const rawRol =
                    parsed.rol ??
                    parsed.role ??
                    parsed.tipoUsuario ??
                    parsed.authorities?.[0]?.authority ??
                    parsed.authorities?.[0] ??
                    'cliente';
                return {
                    nombre: parsed.nombre || parsed.nombreCompleto || parsed.username || 'Usuario',
                    rol: normalizarRol(rawRol),
                };
            }
            return { nombre: String(usuarioGuardado), rol: 'cliente' };
        } catch {
            return {
                nombre: usuarioGuardado,
                rol: normalizarRol(usuarioGuardado),
            };
        }
    }

    const nombrePlano =
        localStorage.getItem('nombreUsuario') ||
        localStorage.getItem('usuario') ||
        (typeof usuarioProp === 'string' && usuarioProp.trim() ? usuarioProp.trim() : null);

    if (nombrePlano) {
        return {
            nombre: nombrePlano,
            rol: normalizarRol(nombrePlano),
        };
    }

    if (usuarioProp && typeof usuarioProp === 'object') {
        const rawRol = usuarioProp.rol ?? usuarioProp.role ?? 'cliente';
        return {
            nombre: usuarioProp.nombre || usuarioProp.username || 'Usuario',
            rol: normalizarRol(rawRol),
        };
    }

    return null;
};

export default function Navbar({ usuario: usuarioProp }) {
    const [cartCount, setCartCount] = useState(0);
    const [menuActive, setMenuActive] = useState(false);
    const [usuario, setUsuario] = useState(null);

    const navRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const sincronizarEstado = () => {
            setCartCount(obtenerCarritoTotal());
            setUsuario(resolverUsuario(usuarioProp));
        };

        sincronizarEstado();
        window.addEventListener('storage', sincronizarEstado);
        const interval = setInterval(sincronizarEstado, 500);

        return () => {
            window.removeEventListener('storage', sincronizarEstado);
            clearInterval(interval);
        };
    }, [usuarioProp]);

    // Consulta opcional al backend cuando hay token para mantener rol y datos al día
    useEffect(() => {
        const token =
            localStorage.getItem('tokenTresCorazones') ||
            localStorage.getItem('token') ||
            (() => {
                try {
                    const u = JSON.parse(localStorage.getItem('usuarioLogueado') || 'null');
                    return u?.token || u?.accessToken || null;
                } catch {
                    return null;
                }
            })();

        if (!token) return;

        let cancelado = false;
        fetch(`${API_BASE_URL}/api/auth/me`, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        })
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                if (cancelado || !data) return;
                const payload = data.usuario || data.data || data;
                const usuarioActualizado = {
                    nombre: payload.nombre || payload.nombreCompleto || payload.username || 'Usuario',
                    rol: normalizarRol(
                        payload.rol ?? payload.role ?? payload.tipoUsuario ?? 'cliente'
                    ),
                };
                setUsuario(usuarioActualizado);
                try {
                    const previo = JSON.parse(localStorage.getItem('usuarioLogueado') || '{}');
                    localStorage.setItem(
                        'usuarioLogueado',
                        JSON.stringify({ ...previo, ...payload, rol: usuarioActualizado.rol })
                    );
                } catch {
                    // Ignora errores de escritura en localStorage
                }
            })
            .catch(() => {
                // Mantiene sesión local si el endpoint aún no está disponible
            });

        return () => {
            cancelado = true;
        };
    }, [location.pathname]);

    useEffect(() => {
        setMenuActive(false);
    }, [location.pathname]);

    useEffect(() => {
        if (!menuActive) return;

        const handleClickOutside = (event) => {
            if (navRef.current && !navRef.current.contains(event.target)) {
                setMenuActive(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setMenuActive(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [menuActive]);

    const cerrarSesion = () => {
        localStorage.removeItem('usuarioLogueado');
        localStorage.removeItem('nombreUsuario');
        localStorage.removeItem('usuario');
        localStorage.removeItem('tokenTresCorazones');
        localStorage.removeItem('token');
        setUsuario(null);
        setMenuActive(false);
        navigate('/');
    };

    const toggleMenu = () => setMenuActive((prev) => !prev);
    const cerrarMenu = () => setMenuActive(false);

    const irAlInicio = (e) => {
        if (e) e.preventDefault();
        setMenuActive(false);
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
        navigate('/');
    };

    const esAdmin = usuario?.rol === 'admin';
    const esCliente = Boolean(usuario) && !esAdmin;

    return (
        <>
            <style>{`
                html, body {
                    margin: 0 !important;
                    padding: 0 !important;
                }

                @keyframes brilloPurpleCarrito {
                    0% {
                        box-shadow: 0 0 8px rgba(155, 93, 229, 0.35), 0 0 14px rgba(155, 93, 229, 0.18);
                    }
                    50% {
                        box-shadow: 0 0 14px rgba(155, 93, 229, 0.7), 0 0 22px rgba(155, 93, 229, 0.35);
                    }
                    100% {
                        box-shadow: 0 0 8px rgba(155, 93, 229, 0.35), 0 0 14px rgba(155, 93, 229, 0.18);
                    }
                }

                .navbar-cart-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    text-decoration: none;
                    color: #3D334E;
                    font-family: 'Poppins', sans-serif;
                    font-size: 0.94rem;
                    font-weight: 500;
                    padding: 7px 14px;
                    border-radius: 999px;
                    background-color: #fbf9fe;
                    border: 1px solid rgba(155, 93, 229, 0.32);
                    transition: transform 0.25s ease, background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
                }

                .navbar-cart-link:hover {
                    background-color: #f5effe;
                    border-color: rgba(155, 93, 229, 0.75);
                    transform: translateY(-1px);
                    box-shadow: 0 0 12px rgba(155, 93, 229, 0.45);
                }

                .navbar-cart-link.con-productos {
                    background-color: #f5effe;
                    border-color: rgba(155, 93, 229, 0.8);
                    animation: brilloPurpleCarrito 2.4s infinite ease-in-out;
                }

                .navbar-cart-svg {
                    width: 19px;
                    height: 19px;
                    color: #8E44AD;
                    flex-shrink: 0;
                    transition: transform 0.25s ease, filter 0.25s ease;
                }

                .navbar-cart-link:hover .navbar-cart-svg,
                .navbar-cart-link.con-productos .navbar-cart-svg {
                    color: #9B5DE5;
                    transform: scale(1.06);
                    filter: drop-shadow(0 0 5px rgba(155, 93, 229, 0.55));
                }

                .navbar-burger-btn {
                    background-color: #fbf9fe;
                    border: 1px solid rgba(155, 93, 229, 0.38);
                    border-radius: 10px;
                    cursor: pointer;
                    display: inline-flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 4.5px;
                    width: 44px;
                    height: 38px;
                    padding: 0;
                    transition: transform 0.25s ease, background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
                    z-index: 10001;
                }

                .navbar-burger-btn:hover {
                    background-color: #f5effe;
                    border-color: #9B5DE5;
                    transform: translateY(-1px);
                    box-shadow: 0 4px 14px rgba(155, 93, 229, 0.28);
                }

                .navbar-burger-btn.abierto {
                    background-color: #f1e8fe;
                    border-color: #9B5DE5;
                    box-shadow: 0 4px 16px rgba(155, 93, 229, 0.35);
                }

                .burger-line {
                    width: 19px;
                    height: 1.8px;
                    border-radius: 999px;
                    background-color: #3D334E;
                    transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease, background-color 0.25s ease, width 0.25s ease;
                    transform-origin: center;
                }

                .navbar-burger-btn:hover .burger-line {
                    background-color: #8E44AD;
                }

                .navbar-burger-btn.abierto .burger-line:nth-child(1) {
                    transform: translateY(6.3px) rotate(45deg);
                    background-color: #8E44AD;
                }

                .navbar-burger-btn.abierto .burger-line:nth-child(2) {
                    opacity: 0;
                    width: 0;
                }

                .navbar-burger-btn.abierto .burger-line:nth-child(3) {
                    transform: translateY(-6.3px) rotate(-45deg);
                    background-color: #8E44AD;
                }

                .nav-menu {
                    position: fixed;
                    top: 75px;
                    right: -320px;
                    width: 290px;
                    max-width: 85vw;
                    height: calc(100vh - 75px);
                    background-color: #ffffff;
                    box-shadow: -6px 0 24px rgba(61, 51, 78, 0.12);
                    border-left: 1px solid rgba(197, 160, 89, 0.25);
                    display: flex;
                    flex-direction: column;
                    padding: 20px 16px;
                    gap: 6px;
                    transition: right 0.3s ease;
                    overflow-y: auto;
                    box-sizing: border-box;
                }

                .nav-menu.active {
                    right: 0;
                }

                .nav-menu a {
                    text-decoration: none;
                    color: #3D334E;
                    font-family: 'Poppins', sans-serif;
                    font-size: 0.96rem;
                    font-weight: 500;
                    padding: 10px 14px;
                    border-radius: 10px;
                    transition: background-color 0.2s ease, color 0.2s ease;
                }

                .nav-menu a:hover,
                .nav-menu a.active {
                    background-color: #f7f4fc;
                    color: #6D6875;
                }

                .menu-divider {
                    width: 100%;
                    border: none;
                    border-top: 1px solid rgba(197, 160, 89, 0.25);
                    margin: 10px 0;
                }

                .menu-btn-login,
                .menu-btn-register {
                    text-align: center;
                    font-weight: 600 !important;
                }

                .menu-btn-login {
                    border: 1px solid #b59ddb;
                    color: #3D334E !important;
                }

                .menu-btn-register {
                    background-color: #b59ddb;
                    color: #ffffff !important;
                    margin-top: 4px;
                }
            `}</style>

            <header
                ref={navRef}
                style={{
                    position: 'fixed',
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
                    zIndex: 9999,
                }}
            >
                {/* Logo y Nombre */}
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <Link
                        to="/"
                        onClick={irAlInicio}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            textDecoration: 'none',
                            cursor: 'pointer',
                        }}
                    >
                        <img
                            src={logoImg}
                            alt="Logo Tres Corazones"
                            style={{ height: '42px', width: 'auto', objectFit: 'contain' }}
                        />
                        <span
                            style={{
                                fontFamily: "'Playfair Display', serif",
                                fontSize: '1.35rem',
                                color: '#C5A059',
                                fontWeight: 600,
                                whiteSpace: 'nowrap',
                            }}
                        >
                            Tres Corazones
                        </span>
                    </Link>
                </div>

                {/* Acciones de la derecha: Carrito púrpura y Menú de 3 líneas */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <Link
                        to="/carrito"
                        className={`navbar-cart-link ${cartCount > 0 ? 'con-productos' : ''}`}
                    >
                        <svg
                            className="navbar-cart-svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="9" cy="21" r="1.5" fill="currentColor" />
                            <circle cx="18" cy="21" r="1.5" fill="currentColor" />
                            <path d="M2.5 3h2l2.4 12.2a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 1.9-1.4L23 7H6.2" />
                        </svg>
                        <span>{cartCount > 0 ? '¡Lleno!' : 'Vacío'}</span>
                    </Link>

                    <button
                        type="button"
                        aria-label={menuActive ? 'Cerrar menú' : 'Abrir menú'}
                        aria-expanded={menuActive}
                        onClick={toggleMenu}
                        className={`navbar-burger-btn ${menuActive ? 'abierto' : ''}`}
                    >
                        <span className="burger-line"></span>
                        <span className="burger-line"></span>
                        <span className="burger-line"></span>
                    </button>
                </div>

                {/* Menú desplegable lateral con lógica por rol y backend */}
                <nav className={`nav-menu ${menuActive ? 'active' : ''}`} style={{ zIndex: 10000 }}>
                    <Link
                        to="/"
                        onClick={irAlInicio}
                        className={location.pathname === '/' ? 'active' : ''}
                    >
                        Inicio
                    </Link>
                    <Link
                        to="/promociones"
                        onClick={cerrarMenu}
                        className={location.pathname === '/promociones' ? 'active' : ''}
                    >
                        Promociones
                    </Link>
                    <Link
                        to="/sobrenosotros"
                        onClick={cerrarMenu}
                        className={location.pathname === '/sobrenosotros' ? 'active' : ''}
                    >
                        Sobre Nosotros
                    </Link>

                    {/* Opciones exclusivas de CLIENTE */}
                    {esCliente && (
                        <Link
                            to="/mispedidos"
                            onClick={cerrarMenu}
                            className={location.pathname === '/mispedidos' ? 'active' : ''}
                        >
                            Mis Pedidos
                        </Link>
                    )}

                    <Link
                        to="/contacto"
                        onClick={cerrarMenu}
                        className={location.pathname === '/contacto' ? 'active' : ''}
                    >
                        Contacto
                    </Link>

                    <hr className="menu-divider" />

                    {usuario ? (
                        <>
                            {esAdmin ? (
                                <>
                                    <div
                                        style={{
                                            padding: '10px 14px',
                                            color: '#28a745',
                                            fontWeight: 'bold',
                                            fontSize: '0.95rem',
                                            textTransform: 'uppercase',
                                        }}
                                    >
                                        HOLA {usuario.nombre || 'ADMI'}
                                    </div>

                                    <Link
                                        to="/gestionarUsuarios"
                                        onClick={cerrarMenu}
                                        className={location.pathname === '/gestionarUsuarios' ? 'active' : ''}
                                        style={{
                                            display: 'block',
                                            padding: '12px 18px',
                                            margin: '6px 4px',
                                            backgroundColor: '#b59ddb',
                                            borderRadius: '25px',
                                            color: '#FFFFFF',
                                            textDecoration: 'none',
                                            fontWeight: '600',
                                            fontSize: '0.92rem',
                                            textAlign: 'center',
                                            boxShadow: '0 4px 15px rgba(181, 157, 219, 0.4)',
                                        }}
                                    >
                                        ⚙️ Panel de Administración
                                    </Link>

                                    <Link
                                        to="/registrarse"
                                        onClick={cerrarMenu}
                                        className="menu-btn-register"
                                    >
                                        Registrarse
                                    </Link>
                                </>
                            ) : (
                                <div
                                    style={{
                                        padding: '10px 14px',
                                        color: '#6D6875',
                                        fontWeight: 'bold',
                                        fontSize: '0.95rem',
                                        textTransform: 'uppercase',
                                    }}
                                >
                                    HOLA {usuario.nombre}
                                </div>
                            )}

                            <button
                                type="button"
                                onClick={cerrarSesion}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: '#dc3545',
                                    textAlign: 'left',
                                    padding: '10px 14px',
                                    cursor: 'pointer',
                                    fontWeight: '600',
                                    width: '100%',
                                    fontSize: '0.95rem',
                                    marginTop: '4px',
                                }}
                            >
                                Cerrar sesión
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" onClick={cerrarMenu} className="menu-btn-login">
                                Iniciar sesión
                            </Link>
                            <Link to="/registrarse" onClick={cerrarMenu} className="menu-btn-register">
                                Registrarse
                            </Link>
                        </>
                    )}
                </nav>
            </header>
        </>
    );
}