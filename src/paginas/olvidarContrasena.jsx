import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/olvidarcontraseña.css';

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
            <img src="img/logo-removebg-preview.png" alt="Logo Tres Corazones" />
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
  );
}