import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/ingresos.css';

const API_BASE_URL = 'http://localhost:8080/api';

const PRODUCTOS_INICIALES = [
    { id: 1, nombre: 'Termo Térmico Pastel 500ml', categoria: 'Termos', precio: 42000, stock: 18 },
    { id: 2, nombre: 'Mug Cerámica Corazón Dorado', categoria: 'Mugs', precio: 28000, stock: 4 },
    { id: 3, nombre: 'Agenda Diaria Dulce Propósito', categoria: 'Agendas', precio: 36000, stock: 25 },
    { id: 4, nombre: 'Vela Aromática Vainilla & Canela', categoria: 'Velas', precio: 24000, stock: 0 },
    { id: 5, nombre: 'Ramo Tejido Crochet Tulipan', categoria: 'Crochet', precio: 55000, stock: 9 },
    { id: 6, nombre: 'Tote Bag Lienzo Tres Corazones', categoria: 'Tote Bags', precio: 30000, stock: 3 },
];

const USUARIOS_INICIALES = [
    {
        id: 1,
        nombre: 'Apellido',
        correo: 'admin.skyheart2026@gmail.com',
        direccion: 'Calle 10 # 20-30',
        fechaNacimiento: '2006-05-15',
        rol: 'ROLE_ADMINISTRADOR',
        habilitado: true,
    },
    {
        id: 2,
        nombre: 'Apellido',
        correo: 'sammy.admin2026@gmail.com',
        direccion: 'Calle 10 # 20-30',
        fechaNacimiento: '2006-05-15',
        rol: 'ROLE_ADMINISTRADOR',
        habilitado: true,
    },
    {
        id: 3,
        nombre: 'Rodríguez',
        correo: 'valentina.cliente2026@gmail.com',
        direccion: 'Calle 25 # 18-40',
        fechaNacimiento: '2003-08-14',
        rol: 'ROLE_CLIENTE',
        habilitado: true,
    },
    {
        id: 4,
        nombre: 'Prueba',
        correo: 'sammyalejandradevia@gmail.com',
        direccion: 'Calle 1',
        fechaNacimiento: '01/01/2000',
        rol: 'ROLE_ADMINISTRADOR',
        habilitado: true,
    },
    {
        id: 5,
        nombre: 'Martínez',
        correo: 'laura.cliente2026@gmail.com',
        direccion: 'Calle 25 # 18-40',
        fechaNacimiento: '2003-05-04',
        rol: 'ROLE_CLIENTE',
        habilitado: true,
    },
    {
        id: 6,
        nombre: 'Ramírez Torres',
        correo: 'isabella.cliente2026@gmail.com',
        direccion: 'Calle 25 # 18-40',
        fechaNacimiento: '2001-06-15',
        rol: 'ROLE_CLIENTE',
        habilitado: true,
    },
    {
        id: 7,
        nombre: 'Gómez',
        correo: 'bodega.skyheart2026@gmail.com',
        direccion: 'Calle 25 # 18-40',
        fechaNacimiento: '2008-08-14',
        rol: 'ROLE_BODEGA',
        habilitado: true,
    },
];

const PEDIDOS_INICIALES = [
    { id: 'PED-1042', cliente: 'valentina.cliente2026@gmail.com', fecha: '2026-12-10', total: 84000, estado: 'En preparación' },
    { id: 'PED-1041', cliente: 'laura.cliente2026@gmail.com', fecha: '2026-12-09', total: 55000, estado: 'Entregado' },
    { id: 'PED-1040', cliente: 'isabella.cliente2026@gmail.com', fecha: '2026-12-08', total: 112000, estado: 'En camino' },
];

const formatearMoneda = (valor) =>
    new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        maximumFractionDigits: 0,
    }).format(valor || 0);

const formatearRol = (rol) => {
    const limpio = String(rol || '').replace('ROLE_', '');
    const mapa = {
        ADMINISTRADOR: 'Administrador',
        ADMIN: 'Administrador',
        CLIENTE: 'Cliente',
        BODEGA: 'Bodega',
        DOMICILIARIO: 'Domiciliario',
    };
    return mapa[limpio] || limpio || 'Cliente';
};

export default function Ingresos() {
    const navigate = useNavigate();
    const auth = useAuth();

    const [tabActiva, setTabActiva] = useState('inventario');
    const [productos, setProductos] = useState(PRODUCTOS_INICIALES);
    const [usuarios, setUsuarios] = useState(USUARIOS_INICIALES);
    const [pedidos, setPedidos] = useState(PEDIDOS_INICIALES);

    const [busqueda, setBusqueda] = useState('');
    const [filtroCategoria, setFiltroCategoria] = useState('TODAS');
    const [filtroRol, setFiltroRol] = useState('TODOS');
    const [cargando, setCargando] = useState(false);
    const [mensajeAlerta, setMensajeAlerta] = useState('');
    const [avisoCuenta, setAvisoCuenta] = useState(null);

    const [modalAbierto, setModalAbierto] = useState(false);
    const [nuevoProducto, setNuevoProducto] = useState({
        nombre: '',
        categoria: 'Termos',
        precio: '',
        stock: '',
    });

    const token =
        auth?.token ||
        localStorage.getItem('tokenTresCorazones') ||
        localStorage.getItem('token') ||
        '';

    useEffect(() => {
        const cargarDatosBackend = async () => {
            setCargando(true);
            const headers = {
                'Content-Type': 'application/json',
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            };

            try {
                const [resProd, resUsu, resPed] = await Promise.allSettled([
                    fetch(`${API_BASE_URL}/productos`, { headers }),
                    fetch(`${API_BASE_URL}/usuarios`, { headers }),
                    fetch(`${API_BASE_URL}/pedidos`, { headers }),
                ]);

                if (resProd.status === 'fulfilled' && resProd.value.ok) {
                    const dataProd = await resProd.value.json();
                    if (Array.isArray(dataProd) && dataProd.length > 0) {
                        setProductos(
                            dataProd.map((p, idx) => ({
                                id: p.id ?? p.idProducto ?? idx + 1,
                                nombre: p.nombre ?? p.nombreProducto ?? 'Producto',
                                categoria: p.categoria?.nombre ?? p.categoria ?? 'General',
                                precio: Number(p.precio ?? p.precioUnitario ?? 0),
                                stock: Number(p.stock ?? p.cantidad ?? 0),
                            }))
                        );
                    }
                }

                if (resUsu.status === 'fulfilled' && resUsu.value.ok) {
                    const dataUsu = await resUsu.value.json();
                    if (Array.isArray(dataUsu) && dataUsu.length > 0) {
                        setUsuarios(
                            dataUsu.map((u, idx) => ({
                                id: u.id ?? u.usuarioId ?? idx + 1,
                                nombre:
                                    u.nombreCompleto ||
                                    u.apellido ||
                                    `${u.nombre || ''} ${u.apellido || ''}`.trim() ||
                                    u.user ||
                                    'Usuario',
                                correo: u.correoUsuario || u.correo || u.email || u.username || 'Sin correo',
                                direccion: u.direccion || 'Sin dirección',
                                fechaNacimiento: u.fechaNacimiento || '—',
                                rol: Array.isArray(u.roles) ? u.roles[0] : u.rol || 'ROLE_CLIENTE',
                                habilitado: u.habilitado !== undefined ? Boolean(u.habilitado) : true,
                            }))
                        );
                    }
                }

                if (resPed.status === 'fulfilled' && resPed.value.ok) {
                    const dataPed = await resPed.value.json();
                    if (Array.isArray(dataPed) && dataPed.length > 0) {
                        setPedidos(
                            dataPed.map((ped, idx) => ({
                                id: ped.codigo || `PED-${ped.id ?? idx + 1000}`,
                                cliente: ped.clienteNombre || ped.usuario?.nombre || 'Cliente',
                                fecha: ped.fechaPedido || '2026-12-10',
                                total: Number(ped.total ?? 0),
                                estado: ped.estado || 'Pendiente',
                            }))
                        );
                    }
                }
            } catch {
                // Mantiene datos locales si algún endpoint no responde
            } finally {
                setCargando(false);
            }
        };

        cargarDatosBackend();
    }, [token]);

    const mostrarNotificacion = (texto) => {
        setMensajeAlerta(texto);
        setTimeout(() => setMensajeAlerta(''), 3200);
    };

    const actualizarStock = (id, delta) => {
        setProductos((prev) =>
            prev.map((prod) =>
                prod.id === id ? { ...prod, stock: Math.max(0, prod.stock + delta) } : prod
            )
        );
        mostrarNotificacion('Stock actualizado correctamente');
    };

    const cambiarRolUsuario = (id, nuevoRol) => {
        setUsuarios((prev) =>
            prev.map((u) => (u.id === id ? { ...u, rol: nuevoRol } : u))
        );
        mostrarNotificacion(`Rol actualizado a ${formatearRol(nuevoRol)}`);
    };

    const toggleEstadoUsuario = (id) => {
        const usuarioObjetivo = usuarios.find((u) => u.id === id);
        if (!usuarioObjetivo) return;

        const seraActivada = !usuarioObjetivo.habilitado;

        setUsuarios((prev) =>
            prev.map((u) => (u.id === id ? { ...u, habilitado: seraActivada } : u))
        );

        const textoAviso = seraActivada
            ? `La cuenta de ${usuarioObjetivo.correo} (${usuarioObjetivo.nombre}) ha sido activada.`
            : `Aviso: Se desactivó la cuenta de ${usuarioObjetivo.correo} (${usuarioObjetivo.nombre}).`;

        setAvisoCuenta({
            id: Date.now(),
            activa: seraActivada,
            texto: textoAviso,
        });

        mostrarNotificacion(textoAviso);
    };

    const guardarNuevoProducto = (e) => {
        e.preventDefault();
        if (!nuevoProducto.nombre.trim()) return;

        const creado = {
            id: Date.now(),
            nombre: nuevoProducto.nombre.trim(),
            categoria: nuevoProducto.categoria,
            precio: Number(nuevoProducto.precio) || 0,
            stock: Number(nuevoProducto.stock) || 0,
        };

        setProductos((prev) => [creado, ...prev]);
        setNuevoProducto({ nombre: '', categoria: 'Termos', precio: '', stock: '' });
        setModalAbierto(false);
        mostrarNotificacion(`Producto "${creado.nombre}" agregado al inventario`);
    };

    const categoriasDisponibles = useMemo(() => {
        const unicas = new Set(productos.map((p) => p.categoria));
        return ['TODAS', ...Array.from(unicas)];
    }, [productos]);

    const productosFiltrados = useMemo(() => {
        return productos.filter((p) => {
            const coincideTexto =
                p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
                p.categoria.toLowerCase().includes(busqueda.toLowerCase());
            const coincideCat = filtroCategoria === 'TODAS' || p.categoria === filtroCategoria;
            return coincideTexto && coincideCat;
        });
    }, [productos, busqueda, filtroCategoria]);

    const usuariosFiltrados = useMemo(() => {
        return usuarios.filter((u) => {
            const coincideTexto =
                u.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
                u.correo.toLowerCase().includes(busqueda.toLowerCase()) ||
                u.direccion.toLowerCase().includes(busqueda.toLowerCase());
            const coincideRol = filtroRol === 'TODOS' || u.rol === filtroRol;
            return coincideTexto && coincideRol;
        });
    }, [usuarios, busqueda, filtroRol]);

    const totalUnidadesStock = productos.reduce((acc, p) => acc + p.stock, 0);
    const productosBajoStock = productos.filter((p) => p.stock <= 5).length;
    const usuariosActivosCount = usuarios.filter((u) => u.habilitado).length;

    return (
        <div className="admin-page-wrapper">
            <div className="admin-container">
                <div className="admin-header">
                    <div>
                        <h1 className="admin-title">⚙️ Panel de Administración</h1>
                        <p className="admin-subtitle">
                            Gestiona el inventario de Tres Corazones, los usuarios registrados y el estado de los pedidos.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        className="admin-tab-btn"
                    >
                        ← Volver a la tienda
                    </button>
                </div>

                {mensajeAlerta && <div className="admin-toast">✨ {mensajeAlerta}</div>}

                <div className="admin-kpis">
                    <div className="kpi-card">
                        <div className="kpi-label">Productos en Catálogo</div>
                        <div className="kpi-value">{productos.length}</div>
                        <span className="kpi-badge">{totalUnidadesStock} unidades totales</span>
                    </div>
                    <div className="kpi-card">
                        <div className="kpi-label">Alertas de Inventario</div>
                        <div className="kpi-value">{productosBajoStock}</div>
                        <span className="kpi-badge kpi-badge--pink">Stock bajo o agotado</span>
                    </div>
                    <div className="kpi-card">
                        <div className="kpi-label">Usuarios Registrados</div>
                        <div className="kpi-value">{usuarios.length}</div>
                        <span className="kpi-badge">{usuariosActivosCount} cuentas activas</span>
                    </div>
                    <div className="kpi-card">
                        <div className="kpi-label">Pedidos Recientes</div>
                        <div className="kpi-value">{pedidos.length}</div>
                        <span className="kpi-badge kpi-badge--peach">En seguimiento</span>
                    </div>
                </div>

                <div className="admin-tabs">
                    <button
                        type="button"
                        className={`admin-tab-btn ${tabActiva === 'inventario' ? 'active' : ''}`}
                        onClick={() => {
                            setTabActiva('inventario');
                            setBusqueda('');
                        }}
                    >
                        📦 Inventario y Stock
                    </button>
                    <button
                        type="button"
                        className={`admin-tab-btn ${tabActiva === 'usuarios' ? 'active' : ''}`}
                        onClick={() => {
                            setTabActiva('usuarios');
                            setBusqueda('');
                        }}
                    >
                        👥 Usuarios Registrados
                    </button>
                    <button
                        type="button"
                        className={`admin-tab-btn ${tabActiva === 'pedidos' ? 'active' : ''}`}
                        onClick={() => {
                            setTabActiva('pedidos');
                            setBusqueda('');
                        }}
                    >
                        🛍️ Pedidos
                    </button>
                </div>

                {avisoCuenta && (
                    <div
                        className={`cuenta-aviso-banner ${
                            avisoCuenta.activa ? 'cuenta-aviso-banner--activa' : 'cuenta-aviso-banner--inactiva'
                        }`}
                        role="alert"
                    >
                        <span>
                            {avisoCuenta.activa ? '✅' : '⚠️'} {avisoCuenta.texto}
                        </span>
                        <button
                            type="button"
                            className="cuenta-aviso-cerrar"
                            onClick={() => setAvisoCuenta(null)}
                            aria-label="Cerrar aviso"
                        >
                            ✕
                        </button>
                    </div>
                )}

                <div className="admin-card">
                    {cargando && <p className="admin-loading">Sincronizando datos con el servidor...</p>}

                    {tabActiva === 'inventario' && (
                        <>
                            <div className="admin-toolbar">
                                <input
                                    type="text"
                                    className="admin-input"
                                    placeholder="Buscar producto por nombre o categoría..."
                                    value={busqueda}
                                    onChange={(e) => setBusqueda(e.target.value)}
                                />
                                <select
                                    className="admin-select"
                                    value={filtroCategoria}
                                    onChange={(e) => setFiltroCategoria(e.target.value)}
                                >
                                    {categoriasDisponibles.map((cat) => (
                                        <option key={cat} value={cat}>
                                            {cat === 'TODAS' ? 'Todas las categorías' : cat}
                                        </option>
                                    ))}
                                </select>
                                <button
                                    type="button"
                                    className="admin-btn-primary"
                                    onClick={() => setModalAbierto(true)}
                                >
                                    + Nuevo Producto
                                </button>
                            </div>

                            <div className="admin-table-wrap">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Producto</th>
                                            <th>Categoría</th>
                                            <th>Precio</th>
                                            <th>Stock Actual</th>
                                            <th>Estado</th>
                                            <th>Ajuste Rápido</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {productosFiltrados.map((prod) => (
                                            <tr key={prod.id}>
                                                <td className="admin-cell-bold">{prod.nombre}</td>
                                                <td>{prod.categoria}</td>
                                                <td>{formatearMoneda(prod.precio)}</td>
                                                <td className="admin-cell-bold">{prod.stock} uds</td>
                                                <td>
                                                    {prod.stock === 0 ? (
                                                        <span className="stock-pill stock-out">Agotado</span>
                                                    ) : prod.stock <= 5 ? (
                                                        <span className="stock-pill stock-low">Bajo Stock</span>
                                                    ) : (
                                                        <span className="stock-pill stock-ok">Disponible</span>
                                                    )}
                                                </td>
                                                <td>
                                                    <div className="stock-controls">
                                                        <button
                                                            type="button"
                                                            className="qty-btn"
                                                            onClick={() => actualizarStock(prod.id, -1)}
                                                            title="Disminuir stock"
                                                        >
                                                            -
                                                        </button>
                                                        <span>{prod.stock}</span>
                                                        <button
                                                            type="button"
                                                            className="qty-btn"
                                                            onClick={() => actualizarStock(prod.id, 1)}
                                                            title="Aumentar stock"
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}

                    {tabActiva === 'usuarios' && (
                        <>
                            <div className="admin-toolbar">
                                <input
                                    type="text"
                                    className="admin-input"
                                    placeholder="Buscar por apellido, correo o dirección..."
                                    value={busqueda}
                                    onChange={(e) => setBusqueda(e.target.value)}
                                />
                                <select
                                    className="admin-select"
                                    value={filtroRol}
                                    onChange={(e) => setFiltroRol(e.target.value)}
                                >
                                    <option value="TODOS">Todos los roles</option>
                                    <option value="ROLE_ADMINISTRADOR">Administrador</option>
                                    <option value="ROLE_CLIENTE">Cliente</option>
                                    <option value="ROLE_BODEGA">Bodega</option>
                                    <option value="ROLE_DOMICILIARIO">Domiciliario</option>
                                </select>
                            </div>

                            <div className="admin-table-wrap">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Apellido</th>
                                            <th>Correo</th>
                                            <th>Dirección</th>
                                            <th>Fecha Nac.</th>
                                            <th>Rol</th>
                                            <th>Estado</th>
                                            <th>Acción</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {usuariosFiltrados.map((u) => (
                                            <tr key={u.id}>
                                                <td className="admin-cell-bold">{u.id}</td>
                                                <td className="admin-cell-bold">{u.nombre}</td>
                                                <td className="admin-cell-email">{u.correo}</td>
                                                <td>{u.direccion}</td>
                                                <td>{u.fechaNacimiento}</td>
                                                <td>
                                                    <select
                                                        className="admin-select"
                                                        value={u.rol}
                                                        onChange={(e) => cambiarRolUsuario(u.id, e.target.value)}
                                                    >
                                                        <option value="ROLE_ADMINISTRADOR">Administrador</option>
                                                        <option value="ROLE_CLIENTE">Cliente</option>
                                                        <option value="ROLE_BODEGA">Bodega</option>
                                                        <option value="ROLE_DOMICILIARIO">Domiciliario</option>
                                                    </select>
                                                </td>
                                                <td>
                                                    <span
                                                        className={`stock-pill ${
                                                            u.habilitado ? 'stock-ok' : 'stock-out'
                                                        }`}
                                                    >
                                                        {u.habilitado ? 'Activo' : 'Inactivo'}
                                                    </span>
                                                </td>
                                                <td>
                                                    <button
                                                        type="button"
                                                        className="admin-tab-btn admin-action-sm"
                                                        onClick={() => toggleEstadoUsuario(u.id)}
                                                    >
                                                        {u.habilitado ? 'Desactivar' : 'Activar'}
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}

                    {tabActiva === 'pedidos' && (
                        <div className="admin-table-wrap">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Código</th>
                                        <th>Cliente</th>
                                        <th>Fecha</th>
                                        <th>Total</th>
                                        <th>Estado</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pedidos.map((ped) => (
                                        <tr key={ped.id}>
                                            <td className="admin-cell-bold">{ped.id}</td>
                                            <td>{ped.cliente}</td>
                                            <td>{ped.fecha}</td>
                                            <td className="admin-cell-bold">{formatearMoneda(ped.total)}</td>
                                            <td>
                                                <span className="kpi-badge">{ped.estado}</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {modalAbierto && (
                <div className="modal-overlay" onClick={() => setModalAbierto(false)}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <h3 className="modal-title">Agregar Producto al Inventario</h3>
                        <form onSubmit={guardarNuevoProducto} className="modal-form">
                            <input
                                type="text"
                                className="admin-input"
                                placeholder="Nombre del producto"
                                required
                                value={nuevoProducto.nombre}
                                onChange={(e) => setNuevoProducto({ ...nuevoProducto, nombre: e.target.value })}
                            />
                            <select
                                className="admin-select"
                                value={nuevoProducto.categoria}
                                onChange={(e) => setNuevoProducto({ ...nuevoProducto, categoria: e.target.value })}
                            >
                                <option value="Termos">Termos</option>
                                <option value="Mugs">Mugs</option>
                                <option value="Agendas">Agendas</option>
                                <option value="Velas">Velas</option>
                                <option value="Crochet">Crochet</option>
                                <option value="Tote Bags">Tote Bags</option>
                                <option value="Kits de Regalo">Kits de Regalo</option>
                            </select>
                            <input
                                type="number"
                                className="admin-input"
                                placeholder="Precio (COP)"
                                min="0"
                                required
                                value={nuevoProducto.precio}
                                onChange={(e) => setNuevoProducto({ ...nuevoProducto, precio: e.target.value })}
                            />
                            <input
                                type="number"
                                className="admin-input"
                                placeholder="Cantidad inicial en stock"
                                min="0"
                                required
                                value={nuevoProducto.stock}
                                onChange={(e) => setNuevoProducto({ ...nuevoProducto, stock: e.target.value })}
                            />
                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="admin-tab-btn"
                                    onClick={() => setModalAbierto(false)}
                                >
                                    Cancelar
                                </button>
                                <button type="submit" className="admin-btn-primary">
                                    Guardar Producto
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}