import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/olvidarcontraseña.css';

import logoPreviewImg from '../assets/logo-removebg-preview.png';

export default function OlvidarContrasena() {
  const navigate = useNavigate();

  const [seccionActual, setSeccionActual] = useState('verificar');
  const [nuevaPass, setNuevaPass] = useState('');
  const [confirmarPass, setConfirmarPass] = useState('');
  
  const [tipoNuevaPass, setTipoNuevaPass] = useState('password');
  const [tipoConfirmarPass, setTipoConfirmarPass] = useState('password');
  
  const [lineaNuevaVisible, setLineaNuevaVisible] = useState(true);
  const [lineaConfirmarVisible, setLineaConfirmarVisible] = useState(true);

  const validarCodigo = (e) => {
    e.preventDefault();
    setSeccionActual('restablecer');
  };

  const guardarNuevaPassword = (e) => {
    e.preventDefault();
    alert("¡Tu contraseña ha sido cambiada con éxito!");
    navigate('/login');
  };

  const mostrarOcultar = (tipo, setTipo, setLineaVisible) => {
    if (tipo === "password") {
      setTipo("text");
      setLineaVisible(false);
    } else {
      setTipo("password");
      setLineaVisible(true);
    }
  };

  return (
    <>
      <style>{`
        .title {
          text-align: center !important;
          margin-bottom: 22px !important;
        }

        .title h2 {
          font-family: 'Playfair Display', serif !important;
          color: #75707D !important;
          font-size: 1.25rem !important;
          font-weight: 500 !important;
          line-height: 1.25 !important;
          text-transform: none !important;
          letter-spacing: 0 !important;
          white-space: nowrap !important;
          margin: 0 0 8px 0 !important;
        }

        .title p {
          font-family: 'Poppins', sans-serif !important;
          color: #A66B6B !important;
          font-size: 0.78rem !important;
          font-weight: 400 !important;
          line-height: 1.35 !important;
          white-space: nowrap !important;
          margin: 0 auto !important;
        }

        @media (max-width: 440px) {
          .title h2 {
            font-size: 1.1rem !important;
          }

          .title p {
            font-size: 0.72rem !important;
            white-space: normal !important;
          }
        }

        #seccion-verificar .form-group {
          display: flex !important;
          flex-direction: column !important;
          margin-bottom: 14px !important;
        }

        #seccion-verificar .form-group label {
          font-family: 'Poppins', sans-serif !important;
          color: #6F6A78 !important;
          font-size: 0.88rem !important;
          font-weight: 600 !important;
          margin-bottom: 8px !important;
        }

        #seccion-verificar .form-group input[type="email"] {
          background-color: #FDF3E7 !important;
          border: 1px solid #F7E8D8 !important;
          border-radius: 12px !important;
          padding: 13px 16px !important;
          font-family: 'Poppins', sans-serif !important;
          font-size: 0.92rem !important;
          color: #4A4453 !important;
          box-sizing: border-box !important;
          width: 100% !important;
        }

        #seccion-verificar .form-group input[type="text"] {
          background-color: #FFFFFF !important;
          border: 1px solid #D8D0D5 !important;
          border-radius: 10px !important;
          padding: 12px 14px !important;
          font-family: 'Poppins', sans-serif !important;
          font-size: 0.9rem !important;
          color: #4A4453 !important;
          box-sizing: border-box !important;
          width: 100% !important;
        }

        #seccion-verificar .btn-action {
          align-self: flex-end !important;
          float: right !important;
          background-color: #FFF9FA !important;
          border: 1.5px solid #F4D5DE !important;
          border-radius: 10px !important;
          color: #B67676 !important;
          font-family: 'Poppins', sans-serif !important;
          font-size: 0.85rem !important;
          font-weight: 600 !important;
          padding: 10px 18px !important;
          margin: 4px 0 18px 0 !important;
          cursor: pointer !important;
          width: auto !important;
        }

        #seccion-verificar .form-group:nth-of-type(2) {
          clear: both !important;
        }

        #seccion-verificar .btn {
          width: 100% !important;
          background: linear-gradient(90deg, #F6CBD6 0%, #D8CCF0 52%, #8F6265 100%) !important;
          border: none !important;
          border-radius: 10px !important;
          color: #26202B !important;
          font-family: 'Poppins', sans-serif !important;
          font-size: 0.95rem !important;
          font-weight: 500 !important;
          padding: 13px 20px !important;
          margin-top: 10px !important;
          cursor: pointer !important;
          box-shadow: 0 4px 10px rgba(143, 98, 101, 0.22) !important;
        }

        .login a {
          color: #A66B6B !important;
          font-family: 'Poppins', sans-serif !important;
          font-size: 0.85rem !important;
          font-weight: 600 !important;
          letter-spacing: 0.5px !important;
          text-decoration: none !important;
        }
      `}</style>

      <div 
        className="container" 
        style={{ 
          background: 'linear-gradient(135deg, #FFF4E8, #F8EDEB, #F7D6E0, #DCCEF9)', 
          backgroundAttachment: 'fixed', 
          minHeight: '100vh', 
          width: '100vw', 
          maxWidth: '100%', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          alignItems: 'center', 
          margin: 0, 
          padding: '30px',
          boxSizing: 'border-box'
        }}
      >
        <div style={{ width: '100%', maxWidth: '420px', background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', padding: '35px', borderRadius: '24px', border: '1px solid rgba(162, 103, 105, 0.25)', boxShadow: '0 10px 30px rgba(220,206,249,0.25), 0 4px 12px rgba(0,0,0,0.05)', margin: '0 auto' }}>
          
          <div className="logo">
            <Link to="/">
              <img src={logoPreviewImg} alt="Logo Tres Corazones" />
            </Link>
          </div>

          {seccionActual === 'verificar' && (
            <div id="seccion-verificar">
              <div className="title">
                <h2>¿Olvidaste tu contraseña?</h2>
                <p>Recupera el acceso a tu cuenta en pocos pasos.</p>
              </div>

              <form onSubmit={validarCodigo}>
                <div className="form-group">
                  <label>Correo electrónico registrado :</label>
                  <input type="email" placeholder="ejemplo@correo.com" required />
                </div>

                <button type="button" className="btn-action">Enviar Código</button>

                <div className="form-group">
                  <label>Código de verificación :</label>
                  <input type="text" placeholder="Ingresa el código recibido" required />
                </div>

                <button type="submit" className="btn">Entrar</button>
              </form>
            </div>
          )}

          {seccionActual === 'restablecer' && (
            <div id="seccion-restablecer">
              <div className="title">
                <h2>Nueva Contraseña</h2>
                <p>Crea una contraseña segura para tu cuenta.</p>
              </div>

              <form onSubmit={guardarNuevaPassword}>
                <div className="form-group password-wrapper">
                  <label>Nueva Contraseña</label>
                  <input 
                    type={tipoNuevaPass}
                    placeholder="Mínimo 6 caracteres" 
                    required
                    value={nuevaPass}
                    onChange={(e) => setNuevaPass(e.target.value)}
                  />
                  <span 
                    className="toggle-password" 
                    style={{ display: nuevaPass.trim().length > 0 ? 'block' : 'none' }}
                    onClick={() => mostrarOcultar(tipoNuevaPass, setTipoNuevaPass, setLineaNuevaVisible)}
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                      <line 
                        x1="2" y1="2" x2="22" y2="22" 
                        stroke="#6D6875" 
                        strokeWidth="2" 
                        style={{ display: lineaNuevaVisible ? 'block' : 'none' }}
                      />
                    </svg>
                  </span>
                </div>

                <div className="form-group password-wrapper">
                  <label>Confirmar Nueva Contraseña</label>
                  <input 
                    type={tipoConfirmarPass}
                    placeholder="Repite tu contraseña" 
                    required
                    value={confirmarPass}
                    onChange={(e) => setConfirmarPass(e.target.value)}
                  />
                  <span 
                    className="toggle-password" 
                    style={{ display: confirmarPass.trim().length > 0 ? 'block' : 'none' }}
                    onClick={() => mostrarOcultar(tipoConfirmarPass, setTipoConfirmarPass, setLineaConfirmarVisible)}
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                      <line 
                        x1="2" y1="2" x2="22" y2="22" 
                        stroke="#6D6875" 
                        strokeWidth="2" 
                        style={{ display: lineaConfirmarVisible ? 'block' : 'none' }}
                      />
                    </svg>
                  </span>
                </div>

                <button type="submit" className="btn">Restablecer Contraseña</button>
              </form>
            </div>
          )}

          <div className="login">
            <Link to="/registrarse">REGISTRARME</Link>
          </div>

        </div>
      </div>
    </>
  );
}