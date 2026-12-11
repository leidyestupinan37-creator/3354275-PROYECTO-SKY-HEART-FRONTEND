import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logoImg from '../assets/logo-removebg-preview.png';

const obtenerCarritoTotal = () => {
    try {
        const carrito = JSON.parse(localStorage.getItem('carritoTresCorazones')) || [];
        return carrito.reduce((sum, item) => sum + (parseInt(item.cantidad, 10) || 0), 0);
    } catch {
        return 0;
    }
};

const normalizarListaRoles = (fuenteRoles) => {
    const arr = Array.isArray(fuenteRoles)
        ? fuenteRoles
        : fuenteRoles
        ? [fuenteRoles]
        : [];

    return arr
        .map((r) =>
            (typeof r === 'string' ? r : r?.rol || r?.nombre || r?.authority || r?.role || '')
                .trim()
                .toUpperCase()
        )
        .filter(Boolean);
};

const resolverUsuarioFallback = () => {
    try {
        const rawSession = sessionStorage.getItem('user');
        if (rawSession) {
            const parsed = JSON.parse(rawSession);
            if (parsed && typeof parsed === 'object') {
                return {
                    nombre: parsed.nombreCompleto || parsed.nombre || parsed.user || parsed.correoUsuario || 'Usuario',
                    roles: normalizarListaRoles(parsed.roles ?? parsed.rol ?? parsed.role),
                };
            }
        }
    } catch {
        // Ignorar error de parseo
    }
    return null;
};

export default function Navbar({ usuario: usuarioProp }) {
    const [cartCount, setCartCount] = useState(0);
    const [menuActive, setMenuActive] = useState(false);
    const [usuarioFallback, setUsuarioFallback] = useState(null);

    const navRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();

    const auth = useAuth();

    useEffect(() => {
        const sincronizarEstado = () => {
            setCartCount(obtenerCarritoTotal());
            setUsuarioFallback(resolverUsuarioFallback());
        };

        sincronizarEstado();
        window.addEventListener('storage', sincronizarEstado);
        const interval = setInterval(sincronizarEstado, 500);

        return () => {
            window.removeEventListener('storage', sincronizarEstado);
            clearInterval(interval);
        };
    }, [usuarioProp, auth.user, location.pathname]);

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
        if (typeof auth.logout === 'function') {
            auth.logout();
        }
        sessionStorage.removeItem('user');
        localStorage.removeItem('usuarioLogueado');
        localStorage.removeItem('nombreUsuario');
        localStorage.removeItem('usuario');
        localStorage.removeItem('tokenTresCorazones');
        localStorage.removeItem('token');
        setUsuarioFallback(null);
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

    const usuarioActivo =
        auth.user ||
        usuarioFallback ||
        (usuarioProp && typeof usuarioProp === 'object'
            ? {
                  nombre: usuarioProp.nombreCompleto || usuarioProp.nombre || usuarioProp.username || 'Usuario',
                  roles: normalizarListaRoles(usuarioProp.roles ?? usuarioProp.rol ?? usuarioProp.role),
              }
            : null);

    const rolesActivos = normalizarListaRoles(
        auth.roles?.length ? auth.roles : usuarioActivo?.roles
    );

    const esAdmin =
        typeof auth.esAdmin === 'function'
            ? auth.esAdmin() || rolesActivos.includes('ROLE_ADMINISTRADOR') || rolesActivos.includes('ROLE_ADMIN')
            : rolesActivos.includes('ROLE_ADMINISTRADOR') || rolesActivos.includes('ROLE_ADMIN');

    const esBodega =
        !esAdmin &&
        (typeof auth.esBodega === 'function'
            ? auth.esBodega() || rolesActivos.includes('ROLE_BODEGA')
            : rolesActivos.includes('ROLE_BODEGA'));

    const esDomiciliario =
        !esAdmin &&
        !esBodega &&
        (typeof auth.esDomiciliario === 'function'
            ? auth.esDomiciliario() || rolesActivos.includes('ROLE_DOMICILIARIO')
            : rolesActivos.includes('ROLE_DOMICILIARIO'));

    const esCliente =
        Boolean(usuarioActivo) && !esAdmin && !esBodega && !esDomiciliario;

    const nombreMostrar =
        usuarioActivo?.nombreCompleto ||
        usuarioActivo?.nombre ||
        usuarioActivo?.user ||
        usuarioActivo?.correoUsuario ||
        'Usuario';

    return (
        <>
            <style>{`
                html, body {
                    margin: 0 !important;
                    padding: 0 !important;
                }

                .navbar-cart-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    text-decoration: none;
                    color: #2d2836 !important;
                    font-family: 'Outfit', sans-serif;
                    font-size: 0.98rem;
                    font-weight: 500;
                    padding: 6px 4px;
                    background: transparent;
                    border: none;
                    box-shadow: none;
                    transition: color 0.2s ease;
                }

                .navbar-cart-link span {
                    color: #2d2836 !important;
                }

                .navbar-cart-link:hover,
                .navbar-cart-link:hover span {
                    color: #111111 !important;
                    background: transparent;
                    border: none;
                    box-shadow: none;
                }

                .navbar-cart-link.con-productos,
                .navbar-cart-link.con-productos span {
                    color: #2d2836 !important;
                    font-weight: 600;
                }

                .navbar-cart-svg {
                    width: 21px;
                    height: 21px;
                    color: #2d2836 !important;
                    flex-shrink: 0;
                    transition: color 0.2s ease;
                }

                .navbar-cart-link:hover .navbar-cart-svg {
                    color: #111111 !important;
                }

                .navbar-burger-btn {
                    background: transparent;
                    border: none;
                    box-shadow: none;
                    border-radius: 0;
                    cursor: pointer;
                    display: inline-flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 5px;
                    width: 36px;
                    height: 36px;
                    padding: 0;
                    transition: opacity 0.2s ease;
                    z-index: 10001;
                }

                .navbar-burger-btn:hover,
                .navbar-burger-btn.abierto {
                    background: transparent;
                    border: none;
                    box-shadow: none;
                }

                .burger-line {
                    width: 22px;
                    height: 2.5px;
                    border-radius: 2px;
                    background-color: #2d2836;
                    transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease, background-color 0.2s ease, width 0.2s ease;
                    transform-origin: center;
                }

                .navbar-burger-btn:hover .burger-line {
                    background-color: #111111;
                }

                .navbar-burger-btn.abierto .burger-line:nth-child(1) {
                    transform: translateY(7.5px) rotate(45deg);
                    background-color: #2d2836;
                }

                .navbar-burger-btn.abierto .burger-line:nth-child(2) {
                    opacity: 0;
                    width: 0;
                }

                .navbar-burger-btn.abierto .burger-line:nth-child(3) {
                    transform: translateY(-7.5px) rotate(-45deg);
                    background-color: #2d2836;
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

                .nav-menu a.menu-nav-link {
                    text-align: center;
                    text-transform: uppercase;
                    letter-spacing: 0.08em;
                }

                .nav-menu a.menu-nav-link.active {
                    background-color: transparent;
                    color: #9c80d4;
                    font-weight: 600;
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

                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <Link
                        to="/carrito"
                        className={`navbar-cart-link ${cartCount > 0 ? 'con-productos' : ''}`}
                    >
                        <svg
                            className="navbar-cart-svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zm-9.83-3.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A.996.996 0 0 0 21.06 4H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 15.37 5.48 17 7 17h12v-2H7.42c-.14 0-.25-.11-.25-.25z" />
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

                <nav className={`nav-menu ${menuActive ? 'active' : ''}`} style={{ zIndex: 10000 }}>
                    <Link
                        to="/"
                        onClick={irAlInicio}
                        className={`menu-nav-link ${location.pathname === '/' ? 'active' : ''}`}
                    >
                        INICIO
                    </Link>
                    <Link
                        to="/promociones"
                        onClick={cerrarMenu}
                        className={`menu-nav-link ${location.pathname === '/promociones' ? 'active' : ''}`}
                    >
                        PROMOCIONES
                    </Link>
                    <Link
                        to="/sobrenosotros"
                        onClick={cerrarMenu}
                        className={`menu-nav-link ${location.pathname === '/sobrenosotros' ? 'active' : ''}`}
                    >
                        SOBRE NOSOTROS
                    </Link>

                    {esCliente && (
                        <>
                            <Link
                                to="/mispedidos"
                                onClick={cerrarMenu}
                                className={`menu-nav-link ${location.pathname === '/mispedidos' ? 'active' : ''}`}
                            >
                                MIS PEDIDOS
                            </Link>
                            <Link
                                to="/seguimientopedidos"
                                onClick={cerrarMenu}
                                className={`menu-nav-link ${location.pathname === '/seguimientopedidos' ? 'active' : ''}`}
                            >
                                SEGUIMIENTO DE PEDIDOS
                            </Link>
                            <Link
                                to="/solicitardevoluciones"
                                onClick={cerrarMenu}
                                className={`menu-nav-link ${location.pathname === '/solicitardevoluciones' ? 'active' : ''}`}
                            >
                                SOLICITAR DEVOLUCIONES
                            </Link>
                        </>
                    )}

                    <Link
                        to="/contacto"
                        onClick={cerrarMenu}
                        className={`menu-nav-link ${location.pathname === '/contacto' ? 'active' : ''}`}
                    >
                        CONTACTO
                    </Link>

                    <hr className="menu-divider" />

                    {usuarioActivo ? (
                        <>
                            <div
                                style={{
                                    padding: '10px 14px',
                                    color: esAdmin ? '#28a745' : '#6D6875',
                                    fontWeight: 'bold',
                                    fontSize: '0.95rem',
                                    textTransform: 'uppercase',
                                    textAlign: 'center',
                                    overflowWrap: 'anywhere',
                                    wordBreak: 'break-word',
                                }}
                            >
                                HOLA {nombreMostrar}
                            </div>

                            {esAdmin && (
                                <Link
                                    to="/admin"
                                    onClick={cerrarMenu}
                                    className={location.pathname === '/admin' ? 'active' : ''}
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
                            )}

                            {esBodega && (
                                <Link
                                    to="/bodega"
                                    onClick={cerrarMenu}
                                    className={location.pathname === '/bodega' ? 'active' : ''}
                                >
                                    📦 Bodega e Inventario
                                </Link>
                            )}

                            {esDomiciliario && (
                                <Link
                                    to="/domicilios"
                                    onClick={cerrarMenu}
                                    className={location.pathname === '/domicilios' ? 'active' : ''}
                                >
                                    🛵 Entregas y Domicilios
                                </Link>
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