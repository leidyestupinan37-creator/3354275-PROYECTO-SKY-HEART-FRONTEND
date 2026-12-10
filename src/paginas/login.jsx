
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import logoTresCorazones from '../assets/logo-removebg-preview.png';

import { loginRequest } from '../api/auth';
import { useAuth } from '../context/AuthContext';

const REMEMBER_USER_KEY = 'skyheart_remember_user';

const obtenerRutaPorRoles = (usuario) => {
    const rolesRaw = usuario?.roles || usuario?.rol || usuario?.role || [];
    const lista = (Array.isArray(rolesRaw) ? rolesRaw : [rolesRaw])
        .map((r) =>
            (typeof r === 'string' ? r : r?.rol || r?.nombre || r?.authority || r?.role || '')
                .trim()
                .toUpperCase()
        )
        .filter(Boolean);

    if (lista.includes('ROLE_ADMINISTRADOR') || lista.includes('ROLE_ADMIN')) {
        return '/admin';
    }
    if (lista.includes('ROLE_BODEGA')) {
        return '/bodega';
    }
    if (lista.includes('ROLE_DOMICILIARIO')) {
        return '/domiciliarios';
    }
    return '/';
};

export default function Login({ onLoginSuccess }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [tipoCuenta, setTipoCuenta] = useState('cliente');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        try {
            const guardado = localStorage.getItem(REMEMBER_USER_KEY);
            if (guardado) {
                setEmail(guardado);
                setRemember(true);
            }
        } catch {
            // Ignorar errores de almacenamiento
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const usuarioLimpio = email.trim();

        try {
            const data = await loginRequest({
                user: usuarioLimpio,
                pass: password,
            });

            if (data?.habilitado === false) {
                setError(
                    data.bloqueadoHasta
                        ? `Tu cuenta está bloqueada hasta ${data.bloqueadoHasta}.`
                        : 'Tu cuenta se encuentra deshabilitada.'
                );
                return;
            }

            const rutaDestino = obtenerRutaPorRoles(data);

            if (
                tipoCuenta === 'administrador' &&
                rutaDestino !== '/admin'
            ) {
                setError('Esta cuenta no tiene permisos de administrador.');
                return;
            }

            if (
                tipoCuenta === 'cliente' &&
                rutaDestino === '/admin'
            ) {
                setError('Esta cuenta está registrada como administrador.');
                return;
            }

            try {
                if (remember) {
                    localStorage.setItem(REMEMBER_USER_KEY, usuarioLimpio);
                } else {
                    localStorage.removeItem(REMEMBER_USER_KEY);
                }
            } catch {
                // Ignorar errores de almacenamiento
            }

            login(data);

            if (onLoginSuccess) {
                onLoginSuccess(data, rutaDestino);
            }

            navigate(rutaDestino, { replace: true });
        } catch (err) {
            const mensajeBackend =
                err?.response?.data?.message ||
                err?.response?.data?.error ||
                (typeof err?.response?.data === 'string' ? err.response.data : null) ||
                'Credenciales incorrectas o error al iniciar sesión.';
            setError(mensajeBackend);
        } finally {
            setLoading(false);
        }
    };

    const handleLogoClick = () => {
        navigate('/');
    };

    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '100vh',
                width: '100vw',
                margin: 0,
                padding: 0,
            }}
        >
            <style
                dangerouslySetInnerHTML={{
                    __html: `
                :root {
                    --bg-crema: #FFF4E8;
                    --rosa-algodon: #F7D6E0;
                    --lila-nube: #DCCEF9;
                    --ivory-rosita: #F8EDEB;
                    --malva-oscuro: #6D6875;
                    --cafe-rosado: #A26769;
                }

                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                    font-family: 'Poppins', 'Inter', sans-serif;
                }

                body {
                    background-color: var(--bg-crema);
                    background: radial-gradient(circle at top right, var(--rosa-algodon), transparent 45%),
                                radial-gradient(circle at bottom left, var(--lila-nube), transparent 45%),
                                var(--bg-crema);
                    font-size: 15px;
                    font-weight: 400;
                    color: var(--malva-oscuro);
                }

                .login-wrapper-container {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                    width: 100%;
                }

                .login-container {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    padding: 36px 40px;
                    border-radius: 32px;
                    width: 420px;
                    box-shadow: 0 20px 40px rgba(109, 104, 117, 0.12);
                    border: 1px solid rgba(255, 255, 255, 0.9);
                    text-align: center;
                }

                .logo-container {
                    margin-bottom: 15px;
                    perspective: 900px;
                }

                .logo-container img {
                    max-width: 175px;
                    height: auto;
                    object-fit: contain;
                    animation: balanceoLogo 2s ease-in-out infinite alternate;
                    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), filter 0.2s ease;
                    cursor: pointer;
                }

                .logo-container img:hover {
                    transform: translateY(-12px) scale(1.1) rotate(5deg);
                    filter: drop-shadow(0 12px 18px rgba(247, 214, 220, 0.8));
                }

                .logo-container img:active {
                    transform: translateY(-4px) scale(0.95);
                }

                @keyframes balanceoLogo {
                    0% {
                        transform: rotate(0deg);
                    }
                    100% {
                        transform: rotate(8deg);
                    }
                }

                .login-header h2 {
                    color: var(--malva-oscuro);
                    font-size: 22px;
                    font-weight: 600;
                    margin-bottom: 4px;
                }

                .login-header p {
                    color: var(--cafe-rosado);
                    font-size: 15px;
                    margin-bottom: 24px;
                    font-weight: 400;
                }

                .error-alert {
                    background-color: #f8d7da;
                    color: #721c24;
                    padding: 10px 14px;
                    border-radius: 12px;
                    margin-bottom: 18px;
                    font-size: 13px;
                    text-align: center;
                    border: 1px solid #f5c6cb;
                }

                .input-group {
                    position: relative;
                    margin-bottom: 18px;
                    text-align: left;
                }

                .input-group label {
                    display: block;
                    font-size: 13px;
                    color: var(--malva-oscuro);
                    margin-bottom: 6px;
                    font-weight: 500;
                    padding-left: 2px;
                }

                .input-group input {
                    width: 100%;
                    padding: 13px 16px;
                    border: 2px solid transparent;
                    background-color: var(--ivory-rosita);
                    border-radius: 14px;
                    font-size: 15px;
                    font-weight: 400;
                    color: var(--malva-oscuro);
                    outline: none;
                    transition: all 0.3s ease;
                }

                .input-group input:focus {
                    background-color: #ffffff;
                    border-color: var(--rosa-algodon);
                    box-shadow: 0 0 15px rgba(247, 214, 220, 0.6);
                }

                .remember-forget {
                    display: flex;
                    align-items: baseline;
                    justify-content: space-between;
                    margin-bottom: 22px;
                    font-size: 13px;
                }

                .remember-forget label {
                    display: inline-flex;
                    align-items: baseline;
                    gap: 6px;
                    font-size: 13px;
                    color: var(--malva-oscuro);
                    cursor: pointer;
                    line-height: 1;
                }

                .remember-forget input[type="checkbox"] {
                    appearance: none;
                    -webkit-appearance: none;
                    width: 14px;
                    height: 14px;
                    border: 1.5px solid var(--malva-oscuro);
                    border-radius: 4px;
                    outline: none;
                    background-color: var(--ivory-rosita);
                    cursor: pointer;
                    display: inline-block;
                    position: relative;
                    top: 2px;
                    margin: 0;
                }

                .remember-forget input[type="checkbox"]:checked {
                    background-color: var(--cafe-rosado);
                    border-color: var(--cafe-rosado);
                }

                .remember-forget a {
                    font-size: 13px;
                    color: var(--cafe-rosado);
                    text-decoration: none;
                    line-height: 1;
                }

                .remember-forget a:hover {
                    color: var(--malva-oscuro);
                    text-decoration: underline;
                }

                .btn-login {
                    width: 100%;
                    padding: 14px;
                    background: linear-gradient(135deg, var(--cafe-rosado), var(--malva-oscuro));
                    color: #ffffff;
                    border: none;
                    border-radius: 14px;
                    font-size: 14px;
                    font-weight: 600;
                    cursor: pointer;
                    box-shadow: 0 8px 18px rgba(162, 103, 105, 0.25);
                    transition: all 0.3s ease;
                }

                .btn-login:hover:not(:disabled) {
                    transform: translateY(-2px);
                    box-shadow: 0 12px 22px rgba(162, 103, 105, 0.35);
                    opacity: 0.95;
                }

                .btn-login:active:not(:disabled) {
                    transform: translateY(1px);
                }

                .btn-login:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }

                .footer-text {
                    margin-top: 20px;
                    font-size: 14px;
                    font-weight: 400;
                    color: var(--malva-oscuro);
                }

                .footer-text a {
                    color: var(--cafe-rosado);
                    text-decoration: none;
                    font-weight: 500;
                }

                .footer-text a:hover {
                    text-decoration: underline;
                }
            `,
                }}
            />

            <div className="login-wrapper-container">
                <div className="login-container">
                    <div className="logo-container">
                        <img
                            src={logoTresCorazones}
                            alt="LOGO"
                            onClick={handleLogoClick}
                            style={{ cursor: 'pointer' }}
                        />
                    </div>

                    <div className="login-header">
                        <h2>INICIAR SESIÓN</h2>
                        <p>Qué alegría verte</p>
                    </div>

                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '12px',
                            marginTop: '8px',
                            marginBottom: '20px',
                        }}
                    >
                        <button
                            type="button"
                            onClick={() => {
                                setTipoCuenta('cliente');
                                setError('');
                            }}
                            style={{
                                padding: '9px 16px',
                                borderRadius: '20px',
                                border: tipoCuenta === 'cliente'
                                    ? '1px solid #B67676'
                                    : '1px solid #E8D6D6',
                                backgroundColor: tipoCuenta === 'cliente' ? '#F7E5E5' : '#FFFFFF',
                                color: '#6D6875',
                                fontSize: '13px',
                                fontWeight: tipoCuenta === 'cliente' ? '600' : '400',
                                cursor: 'pointer',
                                transition: '0.2s',
                            }}
                        >
                            Cliente
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setTipoCuenta('administrador');
                                setError('');
                            }}
                            style={{
                                padding: '9px 16px',
                                borderRadius: '20px',
                                border: tipoCuenta === 'administrador'
                                    ? '1px solid #B67676'
                                    : '1px solid #E8D6D6',
                                backgroundColor: tipoCuenta === 'administrador' ? '#F7E5E5' : '#FFFFFF',
                                color: '#6D6875',
                                fontSize: '13px',
                                fontWeight: tipoCuenta === 'administrador' ? '600' : '400',
                                cursor: 'pointer',
                                transition: '0.2s',
                            }}
                        >
                            Administrador
                        </button>
                    </div>

                    {error && <div className="error-alert">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label htmlFor="email">Correo Electrónico o Usuario</label>
                            <input
                                type="text"
                                id="email"
                                placeholder="ejemplo@correo.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="password">Contraseña</label>
                            <input
                                type="password"
                                id="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="remember-forget">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={remember}
                                    onChange={(e) => setRemember(e.target.checked)}
                                />
                                Recordarme
                            </label>
                            <Link to="/olvidarcontrasena">¿Olvidaste tu contraseña?</Link>
                        </div>

                        <button type="submit" className="btn-login" disabled={loading}>
                            {loading ? 'Ingresando...' : 'Iniciar Sesión'}
                        </button>
                    </form>

                    <p className="footer-text">
                        ¿No tienes cuenta? <Link to="/registrarse">Regístrate</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
