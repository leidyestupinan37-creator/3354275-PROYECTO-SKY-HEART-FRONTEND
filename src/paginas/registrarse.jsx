import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/registrarse.css';

import logoPreviewImg from '../assets/logo-removebg-preview.png';

export default function Registrarse() {
  const [formData, setFormData] = useState({
    nombreCompleto: '',
    fechaNacimiento: '',
    genero: '',
    tipoDocumento: '',
    numeroDocumento: '',
    correo: '',
    celular: '',
    password: '',
    confirmPassword: '',
    aceptarTerminos: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }
    console.log('Datos de registro:', formData);
    alert('¡Registro enviado con éxito!');
  };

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
            <label>Contraseña</label>
            <input
              type="password"
              name="password"
              placeholder="Crea una contraseña"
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

          <button type="submit" className="btn">
            Registrarse
          </button>
        </form>

        <div className="login">
          ¿Ya tienes una cuenta? <Link to="/login">Inicia Sesión</Link>
        </div>
      </div>
    </>
  );
}