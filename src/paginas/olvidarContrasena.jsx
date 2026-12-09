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
    <div className="recuperar-container">
      <div className="recuperar-card">
        {mensaje.texto && (
          <div className={`mensaje ${mensaje.tipo}`}>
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
                <label>Correo electrónico registrado :</label>
                <input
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
                <label>Código de verificación :</label>
                <input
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

            <div className="extra-links">
              <Link to="/login">Volver al inicio de sesión</Link>
              <Link to="/registro">REGISTRARME</Link>
            </div>
          </div>
        )}

        {seccionActual === 'restablecer' && (
          <div id="seccion-restablecer">
            <div className="title">
              <h2>Nueva contraseña</h2>
              <p>Escribe y confirma tu nueva contraseña.</p>
            </div>

            <form onSubmit={guardarNuevaPassword}>
              <div className="form-group">
                <label>Nueva contraseña :</label>
                <div className="password-wrapper">
                  <input
                    type={tipoNuevaPass}
                    placeholder="Mínimo 6 caracteres"
                    value={nuevaPass}
                    onChange={(e) => setNuevaPass(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="toggle-pass"
                    onClick={() =>
                      mostrarOcultar(tipoNuevaPass, setTipoNuevaPass, setLineaNuevaVisible)
                    }
                  >
                    {lineaNuevaVisible ? 'Mostrar' : 'Ocultar'}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label>Confirmar contraseña :</label>
                <div className="password-wrapper">
                  <input
                    type={tipoConfirmarPass}
                    placeholder="Repite la contraseña"
                    value={confirmarPass}
                    onChange={(e) => setConfirmarPass(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="toggle-pass"
                    onClick={() =>
                      mostrarOcultar(
                        tipoConfirmarPass,
                        setTipoConfirmarPass,
                        setLineaConfirmarVisible
                      )
                    }
                  >
                    {lineaConfirmarVisible ? 'Mostrar' : 'Ocultar'}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn" disabled={guardando}>
                {guardando ? 'Guardando...' : 'Guardar contraseña'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}