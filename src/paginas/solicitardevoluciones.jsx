import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Navbar from "../componentes/Navbar";
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";
import { Texto } from "../componentes/texto.jsx";
import '../styles/solicitardevoluciones.css';

export default function Solicitardevoluciones() {
    const [nombreArchivo, setNombreArchivo] = useState('o arrastra tus archivos aquí');
    const [mostrarQuitar, setMostrarQuitar] = useState(false);
    const [mostrarSubir, setMostrarSubir] = useState(true);
    
    const fileInputRef = useRef(null);
    const zonaCargaRef = useRef(null);
    const formRef = useRef(null);

    const manejarClickZona = (e) => {
        if (e.target.id !== 'btnQuitar') {
            fileInputRef.current.click();
        }
    };

    const manejarArchivoCambio = (e) => {
        if (e.target.files.length > 0) {
            mostrarArchivo(e.target.files[0].name);
        }
    };

    const manejarDragOver = (e) => {
        e.preventDefault();
        if (zonaCargaRef.current) {
            zonaCargaRef.current.style.borderColor = '#bfa89e';
            zonaCargaRef.current.style.backgroundColor = '#fdfbf7';
        }
    };

    const manejarDragLeave = () => {
        if (zonaCargaRef.current) {
            zonaCargaRef.current.style.borderColor = '';
            zonaCargaRef.current.style.backgroundColor = '';
        }
    };

    const manejarDrop = (e) => {
        e.preventDefault();
        if (zonaCargaRef.current) {
            zonaCargaRef.current.style.borderColor = '';
            zonaCargaRef.current.style.backgroundColor = '';
        }

        if (e.dataTransfer.files.length > 0) {
            fileInputRef.current.files = e.dataTransfer.files;
            mostrarArchivo(e.dataTransfer.files[0].name);
        }
    };

    const mostrarArchivo = (nombre) => {
        setNombreArchivo("Archivo: " + nombre);
        setMostrarQuitar(true);
        setMostrarSubir(false);
    };

    const quitarArchivo = (e) => {
        e.stopPropagation();
        fileInputRef.current.value = "";
        setNombreArchivo("o arrastra tus archivos aquí");
        setMostrarQuitar(false);
        setMostrarSubir(true);
    };

    const enviarFormulario = (e) => {
        if (formRef.current.checkValidity()) {
            e.preventDefault();
            const modalElement = document.getElementById('confirmarModal');
            if (modalElement && window.bootstrap) {
                const modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalElement);
                modalInstance.show();
            }
        } else {
            formRef.current.reportValidity();
        }
    };

    return (
        <div className="d-flex flex-column min-vh-100">
            <Navbar />

            <div className="offcanvas offcanvas-end" tabIndex="-1" id="side-menu" aria-labelledby="side-menuLabel">
                <div className="offcanvas-header justify-content-end p-4 pb-0">
                    <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>
                <div className="offcanvas-body p-4 nav-menu-links">
                    <Link to="/inicio">Inicio</Link>
                    <Link to="/categorias">Categorías</Link>
                    <Link to="/promociones">Promociones</Link>
                    <Link to="/sobrenosotros">Sobre Nosotros</Link>
                    <Link to="/contacto">Contacto</Link>
                    
                    <hr className="my-4" style={{ borderTop: '1px solid #EFEAE0', opacity: 1 }} />
                    
                    <Link to="/login" className="menu-btn-login">Iniciar sesión</Link>
                    <Link to="/registrarse" className="menu-register-btn text-white">Registrarse</Link>
                </div>
            </div>

            <div className="contenedor-principal flex-grow-1">
                <header className="titulo-seccion mb-4" style={{ display: 'block', visibility: 'visible', opacity: 1 }}>
                    <Texto variant="h1" style={{ fontSize: '2rem', color: '#333333', fontWeight: 'bold', display: 'block', visibility: 'visible', margin: '0 0 8px 0' }}>
                        Devoluciones
                    </Texto>
                    <Texto variant="body" className="subtitulo-seccion text-muted" style={{ color: '#666666', fontSize: '0.95rem', marginBottom: '15px' }}>
                        Gestiona tus solicitudes de devolución de forma rápida y sencilla
                    </Texto>
                    <nav className="migas-container">
                        <Link to="/inicio">Inicio</Link>
                        <span> &gt; </span>
                        <Link to="/mispedidos">Mis Pedidos</Link>
                        <span> &gt; </span>
                        <Link to="/devoluciones">Devoluciones</Link>
                    </nav>
                </header>

                <form className="formulario-devolucion" id="formDevolucion" ref={formRef} onSubmit={(e) => e.preventDefault()}>
                    <div className="card-pedido">
                        <Texto variant="body"><strong>Pedido:</strong> #12345</Texto>
                        <Texto variant="body"><strong>Fecha:</strong> 30/03/2026</Texto>
                        <div className="d-flex align-items-center gap-2 flex-wrap">
                            <label htmlFor="productoSelect" className="m-0"><Texto variant="body"><strong>Producto a devolver *</strong></Texto></label>
                            <select 
                                id="productoSelect" 
                                className="form-select form-select-sm d-inline-block w-auto border-0 bg-light fw-semibold" 
                                style={{ color: '#4a4a4a' }} 
                                required
                            >
                                <option value="">Selecciona el producto</option>
                                <option value="agenda">Agenda planificadora</option>
                                <option value="denario">Denario de plata</option>
                                <option value="velon">Velón aromático espiritual</option>
                                <option value="kit">Kit Coquette de temporada</option>
                            </select>
                        </div>
                    </div>

                    <div className="input-group">
                        <label htmlFor="motivoSelect"><Texto variant="body">Motivo de la devolución *</Texto></label>
                        <select id="motivoSelect" required>
                            <option value="">Seleccionar motivo</option>
                            <option value="dañado">Producto dañado</option>
                            <option value="inesperado">No es lo que esperaba</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label htmlFor="descripcionText"><Texto variant="body">Cuéntanos más (Opcional)</Texto></label>
                        <textarea id="descripcionText" placeholder="Escribe una descripción..."></textarea>
                    </div>

                    <div className="input-group">
                        <label><Texto variant="body">Adjuntar imágenes (Opcional)</Texto></label>
                        <div 
                            className="zona-carga" 
                            id="zonaCarga" 
                            ref={zonaCargaRef}
                            style={{ cursor: 'pointer' }}
                            onClick={manejarClickZona}
                            onDragOver={manejarDragOver}
                            onDragLeave={manejarDragLeave}
                            onDrop={manejarDrop}
                        >
                            {mostrarSubir && (
                                <button type="button" className="btn-subir" id="btnSubir">Subir archivo</button>
                            )}
                            <Texto variant="body" id="archivoNombre" className="m-0">{nombreArchivo}</Texto>
                            
                            <button 
                                type="button" 
                                id="btnQuitar" 
                                onClick={quitarArchivo}
                                style={{ 
                                    display: mostrarQuitar ? 'block' : 'none', 
                                    background: 'none', 
                                    border: 'none', 
                                    color: 'red', 
                                    fontSize: '12px', 
                                    marginTop: '5px' 
                                }}
                            >
                                Eliminar archivo
                            </button>
                            
                            <input 
                                type="file" 
                                id="fileInput" 
                                ref={fileInputRef} 
                                style={{ display: 'none' }} 
                                accept="image/*,.pdf" 
                                onChange={manejarArchivoCambio}
                            />
                        </div>
                        <Texto variant="small">Formatos permitidos: JPG, PNG, PDF (Máx. 5MB)</Texto>
                    </div>

                    <div className="input-group">
                        <label><Texto variant="body">Método de reembolso *</Texto></label>
                        <div className="fila-reembolso">
                            <label className="opcion-tarjeta">
                                <input type="radio" name="reembolso" defaultChecked />
                                <Texto variant="body" as="span">Reembolso a tarjeta original</Texto>
                            </label>
                            <label className="opcion-tarjeta">
                                <input type="radio" name="reembolso" />
                                <Texto variant="body" as="span">Crédito en tienda</Texto>
                            </label>
                        </div>
                    </div>

                    <div className="input-group">
                        <label htmlFor="direccionInput"><Texto variant="body">Dirección de recogida *</Texto></label>
                        <input type="text" id="direccionInput" placeholder="Escribe tu dirección completa..." required />
                    </div>

                    <button type="button" className="btn-enviar" id="btnEnviarForm" onClick={enviarFormulario}>
                        Solicitar devolución
                    </button>
                    
                    <Link to="/mispedidos" className="btn-cancelar text-decoration-none text-center">
                        Cancelar
                    </Link>
                </form>
            </div>

            <div className="modal fade" id="confirmarModal" tabIndex="-1" aria-labelledby="confirmarModalLabel" aria-hidden="true" data-bs-backdrop="static">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header border-0">
                            <Texto variant="h3" className="modal-title" id="confirmarModalLabel">¿Confirmar devolución?</Texto>
                        </div>
                        <div className="modal-body">
                            <Texto variant="body">
                                Hemos recibido tu solicitud de devolución correctamente.<br /><br />
                                Código de seguimiento: <strong>DEV-2026-12345</strong><br /><br />
                                Nuestro equipo revisará la información proporcionada y te contactará en un plazo de 24 a 48 horas hábiles. También hemos enviado una confirmación a tu correo electrónico. 
                                <br /><br />Gracias por confiar en Tres Corazones 💖<br /><br />
                                <em>Estado actual: Solicitud recibida</em>
                            </Texto>
                        </div>
                        <div className="modal-footer border-0">
                            <Link to="/inicio" className="btn btn-secondary text-decoration-none">Cerrar y volver al inicio</Link>
                        </div>
                    </div>
                </div>
            </div>

            <Whatsapp />
            <Footer />
        </div>
    );
}