
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import "../styles/olvidarContraseña.css";
import logoTresCorazones from '../assets/logo-removebg-preview.png';

const API_URL = 'http://localhost:8080/api/usuarios-auth';

export default function OlvidarContrasena() {
  const navigate = useNavigate();

  const [seccionActual, setSeccionActual] = useState('verificar');

  const [correo, setCorreo] = useState('');
  const [codigo, setCodigo] = useState('');
  const [nuevaPass, setNuevaPass] = useState('');
  const [confirmarPass, setConfirmarPass] = useState('');

  const [tipoNuevaPass, setTipoNuevaPass] = useState('password');
  const [tipoConfirmarPass, setTipoConfirmarPass] = useState('password');

  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [tipoMensaje, setTipoMensaje] = useState('');

  const mostrarMensaje = (texto, tipo) => {
    setMensaje(texto);
    setTipoMensaje(tipo);
  };

  // ENVIAR CÓDIGO AL CORREO
  const enviarCodigo = async () => {
    if (!correo.trim()) {
      mostrarMensaje('Ingresa tu correo electrónico.', 'error');
      return;
    }

    setCargando(true);
    setMensaje('');

    try {
      const respuesta = await fetch(`${API_URL}/recuperar-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          correo: correo.trim()
        })
      });

      const data = await respuesta.json().catch(() => ({}));

      if (!respuesta.ok) {
        throw new Error(
          data.mensaje || data.message || 'No fue posible enviar el código.'
        );
      }

      mostrarMensaje(
        data.mensaje || 'Solicitud realizada. Revisa tu correo electrónico.',
        'exito'
      );

    } catch (error) {
      mostrarMensaje(
        error.message || 'No se pudo enviar el código.',
        'error'
      );
    } finally {
      setCargando(false);
    }
  };

  // VERIFICAR CÓDIGO
  const validarCodigo = async (e) => {
    e.preventDefault();

    if (!correo.trim() || !codigo.trim()) {
      mostrarMensaje('Ingresa tu correo y el código de verificación.', 'error');
      return;
    }

    setCargando(true);
    setMensaje('');

    try {
      const respuesta = await fetch(`${API_URL}/verificar-codigo`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          correo: correo.trim(),
          codigo: codigo.trim()
        })
      });

      const data = await respuesta.json().catch(() => ({}));

      if (!respuesta.ok) {
        throw new Error(
          data.mensaje || data.message || 'El código no es válido.'
        );
      }

      mostrarMensaje(
        data.mensaje || 'Código verificado correctamente.',
        'exito'
      );

      setSeccionActual('restablecer');

    } catch (error) {
      mostrarMensaje(
        error.message || 'No fue posible verificar el código.',
        'error'
      );
    } finally {
      setCargando(false);
    }
  };

  // RESTABLECER CONTRASEÑA
  const guardarNuevaPassword = async (e) => {
    e.preventDefault();

    if (nuevaPass.length < 6) {
      mostrarMensaje(
        'La contraseña debe tener mínimo 6 caracteres.',
        'error'
      );
      return;
    }

    if (nuevaPass !== confirmarPass) {
      mostrarMensaje(
        'Las contraseñas no coinciden.',
        'error'
      );
      return;
    }

    setCargando(true);
    setMensaje('');

    try {
      const respuesta = await fetch(`${API_URL}/restablecer-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          correo: correo.trim(),
          codigo: codigo.trim(),
          nuevaPassword: nuevaPass
        })
      });

      const data = await respuesta.json().catch(() => ({}));

      if (!respuesta.ok) {
        throw new Error(
          data.mensaje || data.message || 'No fue posible cambiar la contraseña.'
        );
      }

      alert(
        data.mensaje || '¡Tu contraseña ha sido cambiada con éxito!'
      );

      navigate('/login');

    } catch (error) {
      mostrarMensaje(
        error.message || 'No se pudo cambiar la contraseña.',
        'error'
      );
    } finally {
      setCargando(false);
    }
  };

  // MOSTRAR Y OCULTAR CONTRASEÑA
  const mostrarOcultar = (tipo, setTipo) => {
    setTipo(tipo === 'password' ? 'text' : 'password');
  };

  return (
    <div className="recuperar-container">

      <div className="recuperar-card">

        <div className="logo">
          <Link to="/">
            <img
              src={logoTresCorazones}
              alt="Logo Sky Heart"
            />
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
                <label>Correo electrónico registrado:</label>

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
                disabled={cargando}
              >
                {cargando ? 'Enviando...' : 'Enviar código'}
              </button>

              <div className="form-group">
                <label>Código de verificación:</label>

                <input
                  type="text"
                  placeholder="Ingresa el código recibido"
                  value={codigo}
                  onChange={(e) => setCodigo(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn"
                disabled={cargando}
              >
                {cargando ? 'Verificando...' : 'Verificar código'}
              </button>

            </form>

          </div>
        )}

        {seccionActual === 'restablecer' && (
          <div id="seccion-restablecer">

            <div className="title">
              <h2>Nueva contraseña</h2>
              <p>Crea una contraseña segura para tu cuenta.</p>
            </div>

            <form onSubmit={guardarNuevaPassword}>

              <div className="form-group password-wrapper">

                <label>Nueva contraseña:</label>

                <input
                  type={tipoNuevaPass}
                  placeholder="Mínimo 6 caracteres"
                  required
                  minLength="6"
                  value={nuevaPass}
                  onChange={(e) => setNuevaPass(e.target.value)}
                />

                {nuevaPass.length > 0 && (
                  <span
                    className="toggle-password"
                    onClick={() =>
                      mostrarOcultar(tipoNuevaPass, setTipoNuevaPass)
                    }
                    role="button"
                    aria-label="Mostrar u ocultar contraseña"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />

                      {tipoNuevaPass === 'password' && (
                        <line
                          x1="2"
                          y1="2"
                          x2="22"
                          y2="22"
                          stroke="#6D6875"
                          strokeWidth="2"
                        />
                      )}
                    </svg>
                  </span>
                )}

              </div>

              <div className="form-group password-wrapper">

                <label>Confirmar nueva contraseña:</label>

                <input
                  type={tipoConfirmarPass}
                  placeholder="Repite tu contraseña"
                  required
                  value={confirmarPass}
                  onChange={(e) => setConfirmarPass(e.target.value)}
                />

                {confirmarPass.length > 0 && (
                  <span
                    className="toggle-password"
                    onClick={() =>
                      mostrarOcultar(
                        tipoConfirmarPass,
                        setTipoConfirmarPass
                      )
                    }
                    role="button"
                    aria-label="Mostrar u ocultar contraseña"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />

                      {tipoConfirmarPass === 'password' && (
                        <line
                          x1="2"
                          y1="2"
                          x2="22"
                          y2="22"
                          stroke="#6D6875"
                          strokeWidth="2"
                        />
                      )}
                    </svg>
                  </span>
                )}

              </div>

              <button
                type="submit"
                className="btn"
                disabled={cargando}
              >
                {cargando ? 'Guardando...' : 'Restablecer contraseña'}
              </button>

            </form>

          </div>
        )}

        {mensaje && (
          <div className={`mensaje-recuperacion ${tipoMensaje}`}>
            {mensaje}
          </div>
        )}

        <div className="login">
          <Link to="/login">VOLVER AL INICIO DE SESIÓN</Link>
        </div>

      </div>

    </div>
  );
}
