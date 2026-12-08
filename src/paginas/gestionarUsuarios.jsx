import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Text } from "../componentes/texto";
import Navbar from "../componentes/Navbar";
export default function gestionarUsuarios() {
    const [pestanaActiva, setPestanaActiva] = useState('usuarios');
    const [usuarios, setUsuarios] = useState([]);
    const [inventariosClientes, setInventariosClientes] = useState([]);
    const [devoluciones, setDevoluciones] = useState([]);
    const navigate = useNavigate();

    // Cargar datos del localStorage al iniciar (con datos por defecto si están vacíos)
    useEffect(() => {
        // 1. Usuarios
        const usuariosGuardados = JSON.parse(localStorage.getItem('usuariosTresCorazones'));
        if (usuariosGuardados && usuariosGuardados.length > 0) {
            setUsuarios(usuariosGuardados);
        } else {
            const usuariosPorDefecto = [
                { nombre: 'Sofía Martínez', email: 'sofia.trescorazones@gmail.com', fechaRegistro: '2026-06-10' },
                { nombre: 'Carlos Gómez', email: 'carlos.gomez@hotmail.com', fechaRegistro: '2026-06-12' },
                { nombre: 'Lucía Fernández', email: 'lucia.fernandez@yahoo.com', fechaRegistro: '2026-06-15' }
            ];
            setUsuarios(usuariosPorDefecto);
            localStorage.setItem('usuariosTresCorazones', JSON.stringify(usuariosPorDefecto));
        }

        // 2. Inventarios / Carritos
        const carritoGuardado = JSON.parse(localStorage.getItem('carritoTresCorazones'));
        if (carritoGuardado && carritoGuardado.length > 0) {
            setInventariosClientes(carritoGuardado);
        } else {
            const carritoPorDefecto = [
                { nombre: 'Vela Aromática Artesanal', cantidad: 2, precio: 35000 },
                { nombre: 'Set de Jabones Orgánicos', cantidad: 1, precio: 45000 },
                { nombre: 'Aceite Esencial de Lavanda', cantidad: 3, precio: 28000 }
            ];
            setInventariosClientes(carritoPorDefecto);
            localStorage.setItem('carritoTresCorazones', JSON.stringify(carritoPorDefecto));
        }

        // 3. Devoluciones
        const devolucionesGuardadas = JSON.parse(localStorage.getItem('solicitudesDevolucion'));
        if (devolucionesGuardadas && devolucionesGuardadas.length > 0) {
            setDevoluciones(devolucionesGuardadas);
        } else {
            const devolucionesPorDefecto = [
                { motivo: 'El producto llegó con un pequeño detalle en el empaque', estado: 'Pendiente' },
                { motivo: 'No era la fragancia solicitada en el pedido', estado: 'Aprobado' },
                { motivo: 'Cambio de opinión del cliente sobre el tamaño', estado: 'Revisión' }
            ];
            setDevoluciones(devolucionesPorDefecto);
            localStorage.setItem('solicitudesDevolucion', JSON.stringify(devolucionesPorDefecto));
        }
    }, []);

    // Función para eliminar un usuario registrado
    const eliminarUsuario = (email) => {
        if (window.confirm(`¿Estás segura de eliminar al usuario ${email}?`)) {
            const actualizados = usuarios.filter(u => u.email !== email);
            setUsuarios(actualizados);
            localStorage.setItem('usuariosTresCorazones', JSON.stringify(actualizados));
        }
    };

    // Función para cerrar sesión del admin y volver al login o inicio
    const cerrarSesionAdmin = () => {
        localStorage.removeItem('usuarioLogueado');
        navigate('/login');
    };

    return (
        <>
            {/* Componente Navbar incorporado */}
            <Navbar />

            {/* Contenedor con espacio superior para evitar solapamiento con el Navbar absoluto */}
            <div style={{ ...styles.contenedorPrincipal, paddingTop: '105px' }}>
                {/* Contenedor general estilo tarjeta principal */}
                <div style={styles.wrapperDashboard}>
                    
                    {/* Barra superior de administración con el degradado solicitado */}
                    <header style={styles.headerAdmin}>
                        <div style={styles.headerTitle}>
                            <Text style={{ fontSize: '24px', fontWeight: 'bold', color: '#4a3b4e' }}>
                                Panel de Administración - Tres Corazones
                            </Text>
                            <Text style={{ fontSize: '14px', color: '#4a3b4e', opacity: 0.8 }}>
                                Vista exclusiva de Control Total
                            </Text>
                        </div>
                        <button onClick={cerrarSesionAdmin} style={styles.btnCerrarSesion}>
                            Cerrar Sesión Admin
                        </button>
                    </header>

                    {/* Menú de navegación interno de pestañas */}
                    <nav style={styles.menuTabs}>
                        <button 
                            onClick={() => setPestanaActiva('usuarios')} 
                            style={pestanaActiva === 'usuarios' ? styles.tabActiva : styles.tabInactiva}
                        >
                            👥 Gestión de Usuarios
                        </button>
                        <button 
                            onClick={() => setPestanaActiva('inventarios')} 
                            style={pestanaActiva === 'inventarios' ? styles.tabActiva : styles.tabInactiva}
                        >
                            📦 Inventarios / Carritos
                        </button>
                        <button 
                            onClick={() => setPestanaActiva('reportes')} 
                            style={pestanaActiva === 'reportes' ? styles.tabActiva : styles.tabInactiva}
                        >
                            📊 Reportes y Ventas
                        </button>
                        <button 
                            onClick={() => setPestanaActiva('devoluciones')} 
                            style={pestanaActiva === 'devoluciones' ? styles.tabActiva : styles.tabInactiva}
                        >
                            🔄 Devoluciones
                        </button>
                    </nav>

                    {/* Contenido dinámico según la pestaña seleccionada */}
                    <main style={styles.contenidoDashboard}>
                        
                        {/* 1. GESTIÓN DE USUARIOS */}
                        {pestanaActiva === 'usuarios' && (
                            <div style={styles.seccionCard}>
                                <Text style={{ fontSize: '20px', fontWeight: 'bold', color: '#4a3b4e', marginBottom: '8px' }}>
                                    Usuarios Registrados en la Tienda
                                </Text>
                                <Text style={styles.subtext}>
                                    Aquí puedes visualizar los clientes activos y eliminar cuentas si es necesario.
                                </Text>
                                
                                {usuarios.length === 0 ? (
                                    <Text style={styles.alertaVacia}>No hay usuarios registrados actualmente.</Text>
                                ) : (
                                    <table style={styles.tabla}>
                                        <thead>
                                            <tr style={styles.thTr}>
                                                <th style={styles.th}>Nombre</th>
                                                <th style={styles.th}>Correo Electrónico</th>
                                                <th style={styles.th}>Fecha de Registro</th>
                                                <th style={styles.thAcciones}>Acciones</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {usuarios.map((user, index) => (
                                                <tr key={index} style={styles.tr}>
                                                    <td style={styles.td}>{user.nombre || 'Sin nombre'}</td>
                                                    <td style={styles.td}>{user.email}</td>
                                                    <td style={styles.td}>{user.fechaRegistro || user.fecha || 'No registrada'}</td>
                                                    <td style={styles.tdAcciones}>
                                                        <button 
                                                            onClick={() => eliminarUsuario(user.email)}
                                                            style={styles.btnEliminar}
                                                        >
                                                            Eliminar Usuario
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        )}

                        {/* 2. INVENTARIOS DE USUARIOS */}
                        {pestanaActiva === 'inventarios' && (
                            <div style={styles.seccionCard}>
                                <Text style={{ fontSize: '20px', fontWeight: 'bold', color: '#4a3b4e', marginBottom: '8px' }}>
                                    Inventarios y Productos en Carritos de Clientes
                                </Text>
                                <Text style={styles.subtext}>
                                    Monitorea los productos que los usuarios tienen agregados o seleccionados.
                                </Text>
                                
                                {inventariosClientes.length === 0 ? (
                                    <Text style={styles.alertaVacia}>No hay productos activos en los carritos en este momento.</Text>
                                ) : (
                                    <table style={styles.tabla}>
                                        <thead>
                                            <tr style={styles.thTr}>
                                                <th style={styles.th}>Producto</th>
                                                <th style={styles.th}>Cantidad</th>
                                                <th style={styles.th}>Precio</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {inventariosClientes.map((item, index) => (
                                                <tr key={index} style={styles.tr}>
                                                    <td style={styles.td}>{item.nombre || item.titulo || 'Artículo'}</td>
                                                    <td style={styles.td}>{item.cantidad || 1}</td>
                                                    <td style={styles.td}>${item.precio || 0}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        )}

                        {/* 3. REPORTES */}
                        {pestanaActiva === 'reportes' && (
                            <div style={styles.seccionCard}>
                                <Text style={{ fontSize: '20px', fontWeight: 'bold', color: '#4a3b4e', marginBottom: '8px' }}>
                                    Reportes Generales del Sistema
                                </Text>
                                <Text style={styles.subtext}>
                                    Resumen de actividad y métricas de la plataforma Tres Corazones.
                                </Text>
                                <div style={styles.gridReportes}>
                                    <div style={styles.cardMétrica}>
                                        <Text style={{ fontWeight: '600', color: '#4a3b4e' }}>Total Usuarios</Text>
                                        <Text style={styles.numeroMetrica}>{usuarios.length}</Text>
                                    </div>
                                    <div style={styles.cardMétrica}>
                                        <Text style={{ fontWeight: '600', color: '#4a3b4e' }}>Solicitudes de Devolución</Text>
                                        <Text style={styles.numeroMetrica}>{devoluciones.length}</Text>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 4. DEVOLUCIONES */}
                        {pestanaActiva === 'devoluciones' && (
                            <div style={styles.seccionCard}>
                                <Text style={{ fontSize: '20px', fontWeight: 'bold', color: '#4a3b4e', marginBottom: '8px' }}>
                                    Gestión de Solicitudes de Devolución
                                </Text>
                                <Text style={styles.subtext}>
                                    Revisa los motivos y productos devueltos por los clientes.
                                </Text>
                                {devoluciones.length === 0 ? (
                                    <Text style={styles.alertaVacia}>No hay solicitudes de devolución registradas.</Text>
                                ) : (
                                    <table style={styles.tabla}>
                                        <thead>
                                            <tr style={styles.thTr}>
                                                <th style={styles.th}>Motivo de Devolución</th>
                                                <th style={styles.th}>Estado</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {devoluciones.map((dev, idx) => (
                                                <tr key={idx} style={styles.tr}>
                                                    <td style={styles.td}>{dev.motivo || 'Sin motivo especificado'}</td>
                                                    <td style={styles.td}>{dev.estado || 'Pendiente'}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        )}

                    </main>

                    {/* Botón inferior para regresar a la página anterior */}
                    <div style={styles.contenedorBtnRegresar}>
                        <button onClick={() => navigate(-1)} style={styles.btnRegresar}>
                            ← Volver a la página anterior
                        </button>
                    </div>

                </div>
            </div>
        </>
    );
}

// Estilos
const styles = {
    contenedorPrincipal: {
        minHeight: '100vh',
        backgroundColor: '#FDFBF7',
        fontFamily: "'Poppins', sans-serif",
        color: '#4a3b4e',
        padding: '30px 20px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start'
    },
    wrapperDashboard: {
        width: '100%',
        maxWidth: '1100px',
        backgroundColor: '#FFFFFF',
        borderRadius: '28px',
        boxShadow: '0 15px 40px rgba(74, 59, 78, 0.06)',
        border: '1px solid rgba(209, 166, 105, 0.15)',
        overflow: 'hidden'
    },
    headerAdmin: {
        background: 'linear-gradient(90deg, #f5d6dc 0%, #d5b8c4 50%, #a87d8e 100%)',
        color: '#4a3b4e',
        padding: '25px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid rgba(209, 166, 105, 0.2)'
    },
    headerTitle: {
        display: 'flex',
        flexDirection: 'column'
    },
    btnCerrarSesion: {
        backgroundColor: '#b59ddb',
        color: '#FFFFFF',
        border: 'none',
        padding: '12px 24px',
        borderRadius: '25px',
        cursor: 'pointer',
        fontWeight: '600',
        letterSpacing: '0.5px',
        boxShadow: '0 4px 15px rgba(181, 157, 219, 0.4)',
        transition: 'all 0.3s ease'
    },
    menuTabs: {
        display: 'flex',
        gap: '12px',
        padding: '20px 40px',
        backgroundColor: '#FDFBF7', 
        borderBottom: '1px solid rgba(209, 166, 105, 0.15)',
        flexWrap: 'wrap'
    },
    tabActiva: {
        backgroundColor: '#b59ddb',
        color: '#FFF',
        border: 'none',
        padding: '12px 20px',
        borderRadius: '20px',
        cursor: 'pointer',
        fontWeight: '600',
        boxShadow: '0 4px 10px rgba(181, 157, 219, 0.3)'
    },
    tabInactiva: {
        backgroundColor: '#FFFFFF',
        color: '#4a3b4e',
        border: '1px solid rgba(209, 166, 105, 0.2)',
        padding: '12px 20px',
        borderRadius: '20px',
        cursor: 'pointer',
        fontWeight: '500',
        transition: 'all 0.3s'
    },
    contenidoDashboard: {
        padding: '40px 40px 10px 40px',
        backgroundColor: '#FFFFFF'
    },
    contenedorBtnRegresar: {
        padding: '0 40px 40px 40px',
        display: 'flex',
        justifyContent: 'flex-start',
        backgroundColor: '#FFFFFF'
    },
    btnRegresar: {
        backgroundColor: '#FDFBF7',
        color: '#4a3b4e',
        border: '1px solid rgba(209, 166, 105, 0.3)',
        padding: '12px 24px',
        borderRadius: '25px',
        cursor: 'pointer',
        fontWeight: '600',
        letterSpacing: '0.5px',
        boxShadow: '0 4px 10px rgba(74, 59, 78, 0.03)',
        transition: 'all 0.3s ease'
    },
    seccionCard: {
        backgroundColor: '#FFFFFF',
        padding: '10px',
        borderRadius: '16px'
    },
    subtext: {
        color: '#d1a669',
        fontSize: '14px',
        marginBottom: '20px',
        fontWeight: '500'
    },
    tabla: {
        width: '100%',
        borderCollapse: 'collapse',
        marginTop: '10px'
    },
    thTr: {
        backgroundColor: '#FDFBF7',
        textAlign: 'left'
    },
    th: {
        padding: '14px',
        color: '#4a3b4e',
        fontWeight: '600',
        borderBottom: '2px solid rgba(209, 166, 105, 0.2)'
    },
    thAcciones: {
        padding: '14px',
        textAlign: 'center',
        color: '#4a3b4e',
        fontWeight: '600',
        borderBottom: '2px solid rgba(209, 166, 105, 0.2)'
    },
    tr: {
        borderBottom: '1px solid rgba(74, 59, 78, 0.05)'
    },
    td: {
        padding: '14px',
        color: '#4a3b4e'
    },
    tdAcciones: {
        padding: '14px',
        textAlign: 'center'
    },
    btnEliminar: {
        backgroundColor: '#fbe8e6',
        color: '#c94a4a',
        border: 'none',
        padding: '8px 14px',
        borderRadius: '12px',
        cursor: 'pointer',
        fontWeight: '600'
    },
    alertaVacia: {
        color: '#d1a669',
        fontStyle: 'italic',
        padding: '20px 0'
    },
    gridReportes: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginTop: '20px'
    },
    cardMétrica: {
        backgroundColor: '#FDFBF7',
        padding: '20px',
        borderRadius: '20px',
        textAlign: 'center',
        border: '1px solid rgba(209, 166, 105, 0.15)'
    },
    numeroMetrica: {
        fontSize: '28px',
        fontWeight: '700',
        color: '#d1a669',
        marginTop: '10px'
    }
};