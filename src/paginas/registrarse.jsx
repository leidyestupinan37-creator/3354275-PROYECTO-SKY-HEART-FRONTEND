
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registroClienteRequest } from '../api/auth';
import { useAuth } from '../context/AuthContext';
import '../styles/registrarse.css';

import logoPreviewImg from '../assets/logo-removebg-preview.png';

const barriosPorLocalidadBogota = {
  'Usaquén': [
    'Santa Bárbara', 'Cedritos', 'Chicó Norte (sector)', 'Bella Suiza',
    'Country Club', 'Usaquén Centro', 'El Codito', 'San Cristóbal Norte',
    'Barrancas', 'Verbenal', 'Toberín', 'Tibabita',
  ],
  'Chapinero': [
    'Chapinero Central', 'Chapinero Alto', 'El Chicó', 'Rosales',
    'Quinta Camacho', 'Zona G', 'Zona T', 'El Retiro', 'La Cabrera',
    'Antiguo Country', 'Marly', 'Pardo Rubio', 'Bosque Calderón',
  ],
  'Santa Fe': [
    'Las Nieves', 'La Macarena', 'Bosque Izquierdo', 'San Diego',
    'La Veracruz', 'Egipto', 'Belén', 'Las Cruces', 'Laches',
    'El Rocío', 'Perseverancia',
  ],
  'San Cristóbal': [
    '20 de Julio', 'San Blas', 'La Victoria', 'Altamira',
    'Bello Horizonte', 'Sosiego', 'Velódromo', 'Santa Inés',
    'Guacamayas', 'Juan Rey', 'San José Sur',
  ],
  'Usme': [
    'Usme Centro', 'Yomasa', 'Alfonso López', 'Marichuela',
    'Santa Librada', 'Comuneros', 'Danubio Azul', 'Virrey Sur',
    'El Uval', 'La Fiscala', 'Chuniza',
  ],
  'Tunjuelito': [
    'Venecia', 'El Tunal', 'San Carlos', 'Fátima', 'Isla del Sol',
    'Nuevo Muzú', 'Abraham Lincoln', 'San Vicente Ferrer', 'Tunjuelito',
  ],
  'Bosa': [
    'Bosa Centro', 'El Recreo', 'El Porvenir', 'Laureles',
    'Brasilia', 'San Bernardino', 'Islandia', 'Piamonte',
    'La Libertad', 'Jiménez de Quesada', 'Clarelandia',
  ],
  'Kennedy': [
    'Ciudad Kennedy', 'Castilla', 'Tintal', 'Patio Bonito',
    'Timiza', 'Carvajal', 'Mandalay', 'Marsella',
    'Américas Occidental', 'Banderas', 'Corabastos',
    'Techotiba', 'Provivienda',
  ],
  'Fontibón': [
    'Fontibón Centro', 'Modelia', 'Hayuelos',
    'Ciudad Salitre Occidental', 'Capellanía', 'Villemar',
    'Zona Franca', 'El Recodo', 'Versalles', 'Atahualpa',
  ],
  'Engativá': [
    'Minuto de Dios', 'Quirigua', 'Garcés Navas', 'Boyacá Real',
    'Santa Cecilia', 'Normandía', 'Estrada', 'Las Ferias',
    'Álamos', 'Villas de Granada', 'Bochica', 'Bolivia', 'El Cortijo',
  ],
  'Suba': [
    'Suba Centro', 'Niza', 'Prado Veraniego', 'Colina Campestre',
    'Mazurén', 'Pasadena', 'Pontevedra', 'Ciudad Jardín Norte',
    'Tibabuyes', 'Rincón de Suba', 'Lisboa', 'La Gaitana',
    'Aures', 'Guaymaral',
  ],
  'Barrios Unidos': [
    '7 de Agosto', '12 de Octubre', 'La Castellana', 'Rionegro',
    'Polo Club', 'San Felipe', 'Alcázares', 'Modelo Norte',
    'Simón Bolívar', 'José Joaquín Vargas', 'Benjamín Herrera',
  ],
  'Teusaquillo': [
    'Teusaquillo', 'La Soledad', 'Palermo', 'Galerías',
    'Nicolás de Federmán', 'Paulo VI', 'Ciudad Salitre Oriental',
    'Quinta Paredes', 'Campín', 'Alfonso López', 'Belalcázar',
    'Acevedo Tejada',
  ],
  'Los Mártires': [
    'Ricaurte', 'Paloquemao', 'Santa Isabel', 'Eduardo Santos',
    'La Sabana', 'Samper Mendoza', 'El Listón', 'Voto Nacional',
    'San Victorino (sector)', 'Colseguros',
  ],
  'Antonio Nariño': [
    'Restrepo', 'Ciudad Jardín Sur', 'Policarpa', 'Santander',
    'Eduardo Frei', 'Villa Mayor (sector)', 'Luna Park',
    'Caracas', 'La Fragua', 'San Antonio',
  ],
  'Puente Aranda': [
    'Ciudad Montes', 'Galán', 'Muzú', 'Salazar Gómez',
    'San Rafael', 'Primavera', 'Torremolinos', 'Alcalá',
    'Santa Matilde', 'Zona Industrial', 'Puente Aranda', 'Veraguas',
  ],
  'La Candelaria': [
    'La Catedral', 'La Concordia', 'Egipto (sector)',
    'Belén (sector)', 'Santa Bárbara Centro', 'Las Aguas',
    'Centro Administrativo',
  ],
  'Rafael Uribe Uribe': [
    'Quiroga', 'Olaya', 'Bravo Páez', 'Inglés', 'Claret',
    'Marruecos', 'Diana Turbay', 'Molinos del Sur',
    'Gustavo Restrepo', 'San José', 'Marco Fidel Suárez',
  ],
  'Ciudad Bolívar': [
    'Lucero', 'Meissen', 'Perdomo', 'Sierra Morena', 'Jerusalén',
    'Arborizadora Alta', 'Arborizadora Baja', 'Candelaria La Nueva',
    'Paraíso', 'San Francisco', 'Vista Hermosa', 'Madelena',
  ],
  'Sumapaz': [
    'Corregimiento de Betania', 'Corregimiento de Nazareth',
    'Corregimiento de San Juan',
  ],
};

const localidadesBogota = Object.keys(barriosPorLocalidadBogota);

const localidadesZipaquira = [
  'Comuna 1',
  'Comuna 2',
  'Comuna 3',
  'Comuna 4',
  'Comuna 5',
];

const barriosZipaquira = [
  'Centro',
  'Terraplén',
  'San Antonio',
  'La Concepción',
  'Casablanca',
  'Camino Real',
  'Cataluña',
  'Mirador del Zipa',
  'Villa Catalina',
  'Portachuelo',
  'La Floresta',
  'Potosí',
  'Primero de Mayo',
  'Los Coclíes',
  'San Juanito',
  'El Edén',
  'Altamira',
  'Samaria',
  'Tejar',
  'Los Cedrales',
  'América 500',
  'Villa Luz',
  'La Libertad',
  'Nuevo Horizonte',
  'Rincón del Zipa',
  'El Prado',
  'San Carlos',
  'Santa Isabel',
  'Comuneros',
  'Liberia',
  'La Esperanza',
  'Santa Clara',
  'San Rafael',
  'El Reposo',
  'La Florida',
  'Prados del Mirador',
  'Santa Mónica',
  'La Esmeralda',
  'Villa Marina',
  'Santa Rita',
  'Villa María',
  'La Paz',
  'San Pablo',
  'Algarra I',
  'Algarra II',
  'Algarra III',
  'Las Villas',
  'Julio Caro',
  'Villas del Rosario',
  'Camino de Barandillas',
  'Rincón de Barandillas',
  'Portal de Barandillas',
];

export default function Registrarse() {
  const [tipoCuenta, setTipoCuenta] = useState('cliente');

  const [formData, setFormData] = useState({
    nombreCompleto: '',
    fechaNacimiento: '',
    genero: '',
    tipoDocumento: '',
    numeroDocumento: '',
    correo: '',
    celular: '',
    direccion: '',
    barrio: '',
    localidad: '',
    ciudad: '',
    password: '',
    confirmPassword: '',
    aceptarTerminos: false,
  });

  const [error, setError] = useState('');
  const [mensajeExito, setMensajeExito] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
      ...(name === 'ciudad'
        ? { barrio: '', localidad: '' }
        : {}),
      ...(name === 'localidad'
        ? { barrio: '' }
        : {}),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMensajeExito('');

    if (tipoCuenta === 'administrador') {
      setError(
        'El registro de administradores requiere autorización. Comunícate con el administrador del sistema.'
      );
      return;
    }

    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    if (!formData.aceptarTerminos) {
      setError('Debes aceptar los términos y condiciones.');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        nombreCompleto: formData.nombreCompleto.trim(),
        fechaNacimiento: formData.fechaNacimiento,
        genero: formData.genero,
        tipoDocumento: formData.tipoDocumento,
        numeroDocumento: formData.numeroDocumento.trim(),
        correo: formData.correo.trim(),
        celular: formData.celular.trim(),
        direccion: formData.direccion.trim(),
        barrio: formData.barrio.trim(),
        localidad: formData.localidad.trim(),
        ciudad: formData.ciudad,
        password: formData.password,
      };

      const data = await registroClienteRequest(payload);

      if (data && (data.token || data.roles || data.user)) {
        login(data);
        navigate('/');
      } else {
        setMensajeExito('¡Cuenta creada con éxito! Ya puedes iniciar sesión.');
        setTimeout(() => {
          navigate('/login');
        }, 1200);
      }
    } catch (err) {
      const mensajeBackend =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        (typeof err?.response?.data === 'string' ? err.response.data : null) ||
        'No se pudo completar el registro. Verifica tus datos e inténtalo de nuevo.';

      setError(mensajeBackend);
    } finally {
      setLoading(false);
    }
  };

  const localidadesDisponibles =
    formData.ciudad === '11001'
      ? localidadesBogota
      : formData.ciudad === '25899'
        ? localidadesZipaquira
        : [];

  const barriosDisponibles =
    formData.ciudad === '11001'
      ? (barriosPorLocalidadBogota[formData.localidad] || [])
      : formData.ciudad === '25899'
        ? barriosZipaquira
        : [];

  const barrioDeshabilitado =
    !formData.ciudad ||
    (formData.ciudad === '11001' && !formData.localidad);

  return (
    <>
      <style>{`
        .title {
          text-align: center !important;
          margin-bottom: 24px !important;
        }

        .title h1 {
          font-family: 'Playfair Display', serif !important;
          color: #383838 !important;
          font-size: 2.35rem !important;
          font-weight: 500 !important;
          line-height: 1.2 !important;
          text-transform: none !important;
          letter-spacing: 0 !important;
          margin: 0 0 10px 0 !important;
        }

        .title p {
          font-family: 'Poppins', sans-serif !important;
          color: #B67676 !important;
          font-size: 0.95rem !important;
          font-weight: 400 !important;
          line-height: 1.4 !important;
          margin: 0 auto !important;
        }
      `}</style>

      <div className="container">
        <div className="logo">
          <Link to="/">
            <img src={logoPreviewImg} alt="Logo Tres Corazones" />
          </Link>
        </div>

        <div className="title">
          <h1>Crear Cuenta</h1>
          <p>Únete a Tres Corazones y empieza tu experiencia.</p>
        </div>

        <div className="form-group">
          <label>¿Cómo deseas registrarte?</label>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '12px',
              marginTop: '8px',
              marginBottom: '15px',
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
                border:
                  tipoCuenta === 'cliente'
                    ? '1px solid #B67676'
                    : '1px solid #E8D6D6',
                backgroundColor:
                  tipoCuenta === 'cliente' ? '#F7E5E5' : '#FFFFFF',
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
                border:
                  tipoCuenta === 'administrador'
                    ? '1px solid #B67676'
                    : '1px solid #E8D6D6',
                backgroundColor:
                  tipoCuenta === 'administrador' ? '#F7E5E5' : '#FFFFFF',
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
        </div>

        {error && (
          <div
            className="error-alert"
            style={{
              backgroundColor: '#f8d7da',
              color: '#721c24',
              padding: '10px 14px',
              borderRadius: '12px',
              marginBottom: '16px',
              fontSize: '13px',
              textAlign: 'center',
              border: '1px solid #f5c6cb',
            }}
          >
            {error}
          </div>
        )}

        {mensajeExito && (
          <div
            style={{
              backgroundColor: '#d4edda',
              color: '#155724',
              padding: '10px 14px',
              borderRadius: '12px',
              marginBottom: '16px',
              fontSize: '13px',
              textAlign: 'center',
              border: '1px solid #c3e6cb',
            }}
          >
            {mensajeExito}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre Completo</label>
            <input
              type="text"
              name="nombreCompleto"
              placeholder="Tu nombre y apellido"
              value={formData.nombreCompleto}
              onChange={handleChange}
              required
            />
          </div>

          <div className="row">
            <div className="form-group">
              <label>Fecha de Nacimiento</label>
              <input
                type="date"
                name="fechaNacimiento"
                max={new Date().toISOString().split('T')[0]}
                value={formData.fechaNacimiento}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Género</label>
              <select
                name="genero"
                value={formData.genero}
                onChange={handleChange}
                required
              >
                <option value="">Seleccionar</option>
                <option value="Masculino">Masculino</option>
                <option value="Femenino">Femenino</option>
                <option value="Otro">Otro</option>
              </select>
            </div>
          </div>

          <div className="row">
            <div className="form-group">
              <label>Tipo de Documento</label>
              <select
                name="tipoDocumento"
                value={formData.tipoDocumento}
                onChange={handleChange}
                required
              >
                <option value="">Seleccionar</option>
                <option value="Cédula">Cédula</option>
                <option value="Pasaporte">Pasaporte</option>
                <option value="DNI">DNI</option>
              </select>
            </div>

            <div className="form-group">
              <label>Número de Documento</label>
              <input
                type="text"
                name="numeroDocumento"
                placeholder="123456789"
                value={formData.numeroDocumento}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Correo Electrónico</label>
            <input
              type="email"
              name="correo"
              placeholder="ejemplo@correo.com"
              value={formData.correo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Número de Celular</label>
            <input
              type="tel"
              name="celular"
              placeholder="+57 300 000 0000"
              value={formData.celular}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Dirección Exacta</label>
            <input
              type="text"
              name="direccion"
              placeholder="Ej. Calle 14 # 100-20"
              value={formData.direccion}
              onChange={handleChange}
              required
            />
          </div>

          <div className="row">
            <div className="form-group">
              <label>Barrio</label>
              <select
                name="barrio"
                value={formData.barrio}
                onChange={handleChange}
                required
                disabled={barrioDeshabilitado}
              >
                <option value="">Seleccionar barrio</option>

                {barriosDisponibles.map((barrio) => (
                  <option key={barrio} value={barrio}>
                    {barrio}
                  </option>
                ))}

                <option value="Otro">Otro</option>
              </select>
            </div>

            <div className="form-group">
              <label>
                {formData.ciudad === '25899' ? 'Comuna' : 'Localidad'}
              </label>

              <select
                name="localidad"
                value={formData.localidad}
                onChange={handleChange}
                required
                disabled={!formData.ciudad}
              >
                <option value="">
                  {formData.ciudad === '25899'
                    ? 'Seleccionar comuna'
                    : 'Seleccionar localidad'}
                </option>

                {localidadesDisponibles.map((localidad) => (
                  <option key={localidad} value={localidad}>
                    {localidad}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Ciudad</label>
            <select
              name="ciudad"
              value={formData.ciudad}
              onChange={handleChange}
              required
            >
              <option value="">Seleccionar ciudad</option>
              <option value="11001">Bogotá D.C.</option>
              <option value="25899">Zipaquirá</option>
            </select>
          </div>

          <div className="form-group">
            <label>Contraseña</label>
            <input
              type="password"
              name="password"
              placeholder="Crea una contraseña (mínimo 6 caracteres)"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Confirmar Contraseña</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Repite tu contraseña"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <div className="checkbox">
            <input
              type="checkbox"
              name="aceptarTerminos"
              checked={formData.aceptarTerminos}
              onChange={handleChange}
              required
            />
            <span>Acepto términos y condiciones</span>
          </div>

          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Registrando...' : 'Registrarse'}
          </button>
        </form>

        <div className="login">
          ¿Ya tienes una cuenta? <Link to="/login">Inicia Sesión</Link>
        </div>
      </div>
    </>
  );
}
