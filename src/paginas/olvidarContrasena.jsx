import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/olvidarcontraseña.css';

const API_URL = 'http://localhost:4000/api/auth';

export default function OlvidarContrasena() {
  const navigate = useNavigate();

  const [seccionActual, setSeccionActual] = useState('verificar');
  const [correo, setCorreo] = useState('');
  const [codigoIngresado, setCodigoIngresado] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [verificando, setVerificando] = useState(false);
  const [guardando, setGuardando] = useState(false);

  const [nuevaPass, setNuevaPass] = useState('');
  const [confirmarPass, setConfirmarPass] = useState('');

  const [tipoNuevaPass, setTipoNuevaPass] = useState('password');
  const [tipoConfirmarPass, setTipoConfirmarPass] = useState('password');

  const [lineaNuevaVisible, setLineaNuevaVisible] = useState(true);
  const [lineaConfirmarVisible, setLineaConfirmarVisible] = useState(true);

  const [mensaje, setMensaje] = useState({ tipo: '', texto: '' });

  const enviarCodigo = async () => {
    const correoLimpio = correo.trim();
    if (!correoLimpio || !correoLimpio.includes('@')) {
      setMensaje({ tipo: 'error', texto: 'Ingresa un correo electrónico válido primero.' });
      return;
    }

    setEnviando(true);
    setMensaje({ tipo: '', texto: '' });

    try {
      const res = await fetch(`${API_URL}/enviar-codigo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo: correoLimpio })
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setMensaje({ tipo: 'error', texto: data.mensaje || 'No se pudo enviar el código.' });
        return;
      }

      setMensaje({
        tipo: 'info',
        texto: `Código enviado a ${correoLimpio}. Revisa tu bandeja o spam.`
      });
    } catch {
      setMensaje({
        tipo: 'error',
        texto: 'No se pudo conectar con el servidor de recuperación (puerto 4000).'
      });
    } finally {
      setEnviando(false);
    }
  };

  const validarCodigo = async (e) => {
    e.preventDefault();

    if (!codigoIngresado.trim()) {
      setMensaje({ tipo: 'error', texto: 'Ingresa el código de verificación.' });
      return;
    }

    setVerificando(true);
    setMensaje({ tipo: '', texto: '' });

    try {
      const res = await fetch(`${API_URL}/verificar-codigo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          correo: correo.trim(),
          codigo: codigoIngresado.trim()
        })
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setMensaje({ tipo: 'error', texto: data.mensaje || 'El código no es válido.' });
        return;
      }

      setMensaje({ tipo: '', texto: '' });
      setSeccionActual('restablecer');
    } catch {
      setMensaje({ tipo: 'error', texto: 'No se pudo verificar el código con el servidor.' });
    } finally {
      setVerificando(false);
    }
  };

  const guardarNuevaPassword = async (e) => {
    e.preventDefault();

    if (nuevaPass.length < 6) {
      setMensaje({ tipo: 'error', texto: 'La contraseña debe tener al menos 6 caracteres.' });
      return;
    }

    if (nuevaPass !== confirmarPass) {
      setMensaje({ tipo: 'error', texto: 'Las contraseñas no coinciden.' });
      return;
    }

    setGuardando(true);
    setMensaje({ tipo: '', texto: '' });

    try {
      const res = await fetch(`${API_URL}/restablecer-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          correo: correo.trim(),
          codigo: codigoIngresado.trim(),
          nuevaPassword: nuevaPass
        })
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setMensaje({
          tipo: 'error',
          texto: data.mensaje || 'No se pudo restablecer la contraseña.'
        });
        return;
      }

      setMensaje({ tipo: 'exito', texto: '¡Tu contraseña ha sido cambiada con éxito!' });

      setTimeout(() => {
        navigate('/login');
      }, 1200);
    } catch {
      setMensaje({ tipo: 'error', texto: 'Error de red al guardar la nueva contraseña.' });
    } finally {
      setGuardando(false);
    }
  };

  const mostrarOcultar = (tipo, setTipo, setLineaVisible) => {
    if (tipo === 'password') {
      setTipo('text');
      setLineaVisible(false);
    } else {
      setTipo('password');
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
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        margin: 0,
        padding: '30px',
        boxSizing: 'border-box'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '420px',
          background: 'rgba(255,255,255,0.75)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          padding: '35px',
          borderRadius: '24px',
          border: '1px solid rgba(162, 103, 105, 0.25)',
          boxShadow: '0 10px 30px rgba(220,206,249,0.25), 0 4px 12px rgba(0,0,0,0.05)',
          margin: '0 auto',
          boxSizing: 'border-box'
        }}
      >
        <div className="logo">
          <Link to="/">
            <img src="/img/logo-removebg-preview.png" alt="Logo Tres Corazones" />
          </Link>
        </div>

        {mensaje.texto && (
          <div
            role="alert"
            style={{
              marginBottom: '16px',
              padding: '10px 14px',
              borderRadius: '10px',
              fontSize: '0.9rem',
              backgroundColor:
                mensaje.tipo === 'error'
                  ? 'rgba(220, 53, 69, 0.12)'
                  : mensaje.tipo === 'exito'
                  ? 'rgba(25, 135, 84, 0.14)'
                  : 'rgba(109, 104, 117, 0.12)',
              color:
                mensaje.tipo === 'error'
                  ? '#842029'
                  : mensaje.tipo === 'exito'
                  ? '#0f5132'
                  : '#3d3846'
            }}
          >
            {mensaje.texto}
          </div>
        )}

        {seccionActual === 'verificar' && (
          <div id="seccion-verificar">
            <div className="title">
              <h2>¿Olvidaste tu contraseña?</h2>
              <p>Recupera el acceso a tu cuenta en pocos pasos.</p>
            </div>

            <form onSubmit={validarCodigo}>
              <div className="form-group">
                <label htmlFor="correo">Correo electrónico registrado :</label>
                <input
                  id="correo"
                  type="email"
                  placeholder="ejemplo@correo.com"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  required
                />
              </div>

              <button
                type="button"
                className="btn-action"
                onClick={enviarCodigo}
                disabled={enviando}
              >
                {enviando ? 'Enviando...' : 'Enviar Código'}
              </button>

              <div className="form-group">
                <label htmlFor="codigo">Código de verificación :</label>
                <input
                  id="codigo"
                  type="text"
                  placeholder="Ingresa el código recibido"
                  value={codigoIngresado}
                  onChange={(e) => setCodigoIngresado(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn" disabled={verificando}>
                {verificando ? 'Verificando...' : 'Entrar'}
              </button>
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
                <label htmlFor="nueva-pass">Nueva Contraseña</label>
                <input
                  id="nueva-pass"
                  type={tipoNuevaPass}
                  placeholder="Mínimo 6 caracteres"
                  required
                  value={nuevaPass}
                  onChange={(e) => setNuevaPass(e.target.value)}
                />
                <span
                  className="toggle-password"
                  style={{ display: nuevaPass.trim().length > 0 ? 'block' : 'none' }}
                  onClick={() =>
                    mostrarOcultar(tipoNuevaPass, setTipoNuevaPass, setLineaNuevaVisible)
                  }
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                    <line
                      x1="2"
                      y1="2"
                      x2="22"
                      y2="22"
                      stroke="#6D6875"
                      strokeWidth="2"
                      style={{ display: lineaNuevaVisible ? 'block' : 'none' }}
                    />
                  </svg>
                </span>
              </div>

              <div className="form-group password-wrapper">
                <label htmlFor="confirmar-pass">Confirmar Nueva Contraseña</label>
                <input
                  id="confirmar-pass"
                  type={tipoConfirmarPass}
                  placeholder="Repite tu contraseña"
                  required
                  value={confirmarPass}
                  onChange={(e) => setConfirmarPass(e.target.value)}
                />
                <span
                  className="toggle-password"
                  style={{ display: confirmarPass.trim().length > 0 ? 'block' : 'none' }}
                  onClick={() =>
                    mostrarOcultar(
                      tipoConfirmarPass,
                      setTipoConfirmarPass,
                      setLineaConfirmarVisible
                    )
                  }
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                    <line
                      x1="2"
                      y1="2"
                      x2="22"
                      y2="22"
                      stroke="#6D6875"
                      strokeWidth="2"
                      style={{ display: lineaConfirmarVisible ? 'block' : 'none' }}
                    />
                  </svg>
                </span>
              </div>

              <button type="submit" className="btn" disabled={guardando}>
                {guardando ? 'Guardando...' : 'Restablecer Contraseña'}
              </button>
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