import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/carrito.css'; // Asegúrate de importar tus estilos de carrito actualizados
import Navbar from "../componentes/Navbar";// 1. Importas tu componente Navbar aquí arriba

function Carrito() {
  const [carrito, setCarrito] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const CLAVE_CARRITO = 'carritoTresCorazones';

  useEffect(() => {
    cargarCarrito();
  }, []);

  const cargarCarrito = () => {
    const carritoGuardado = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
    setCarrito(carritoGuardado);
    actualizarContador(carritoGuardado);
  };

  const actualizarContador = (itemsCarrito) => {
    const totalItems = itemsCarrito.reduce((sum, item) => sum + item.cantidad, 0);
    setCartCount(totalItems);
  };

  const guardarYActualizar = (nuevoCarrito) => {
    setCarrito(nuevoCarrito);
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(nuevoCarrito));
    actualizarContador(nuevoCarrito);
  };

  const aumentarCantidad = (index) => {
    const nuevoCarrito = [...carrito];
    nuevoCarrito[index].cantidad += 1;
    guardarYActualizar(nuevoCarrito);
  };

  const disminuirCantidad = (index) => {
    const nuevoCarrito = [...carrito];
    if (nuevoCarrito[index].cantidad > 1) {
      nuevoCarrito[index].cantidad -= 1;
    } else {
      nuevoCarrito.splice(index, 1);
    }
    guardarYActualizar(nuevoCarrito);
  };

  const eliminarProducto = (index) => {
    const nuevoCarrito = [...carrito];
    nuevoCarrito.splice(index, 1);
    guardarYActualizar(nuevoCarrito);
  };

  // Cálculos de totales
  const cantidadTotal = carrito.reduce((sum, item) => sum + item.cantidad, 0);
  const totalGeneral = carrito.reduce((sum, item) => sum + (Number(item.precio) * item.cantidad), 0);

 return (
    <div style={{ width: '100%', minHeight: '150vh', overflowX: 'hidden' }}>
      {/* Navbar de lado a lado */}
      <Navbar />

      {/* Menú lateral desplegable */}
      <nav className="nav-menu" id="side-menu" style={{ right: isMenuOpen ? '0px' : '-320px' }}>
        <button 
          className="close-menu" 
          id="close-menu" 
          onClick={() => setIsMenuOpen(false)}
        >
          <i className="fas fa-times"></i>
        </button>

        <Link to="/" className="active" onClick={() => setIsMenuOpen(false)}>Inicio</Link>
        <Link to="/promociones" onClick={() => setIsMenuOpen(false)}>Promociones</Link>
        <Link to="/sobrenosotros" onClick={() => setIsMenuOpen(false)}>Sobre Nosotros</Link>
        <Link to="/mispedidos" onClick={() => setIsMenuOpen(false)}>Mis Pedidos</Link>
        <Link to="/contacto" onClick={() => setIsMenuOpen(false)}>Contacto</Link>

        <hr className="menu-divider" style={{ width: '100%', border: 0, borderTop: '1px solid #eee', margin: '10px 0 20px 0' }} />

        <Link to="/login" className="menu-login" onClick={() => setIsMenuOpen(false)}>INICIAR SESIÓN</Link>
        <Link to="/registrarse" className="menu-register" onClick={() => setIsMenuOpen(false)}>REGISTRARSE</Link>
      </nav>

      {/* Título de la página */}
      <section className="titulo">
        <h1>Mi Carrito</h1>
        <p>Revisa tus productos antes de finalizar la compra.</p>
      </section>

      {/* Contenedor de productos dinámicos */}
      <section className="contenedor-carrito" id="contenedor-productos-carrito">
        {carrito.length === 0 ? (
          <p style={{ textAlign: 'center', padding: '20px', color: 'var(--malva-oscuro)' }}>Tu carrito está vacío.</p>
        ) : (
          carrito.map((producto, indice) => {
            const precioNum = Number(producto.precio);
            return (
              <div className="producto" data-index={indice} key={indice}>
                <img src={producto.imagen || 'IMG/default.png'} alt={producto.nombre} />
                <div className="info">
                  <h3>{producto.nombre}</h3>
                  <div className="precio-cantidad-container">
                    <span className="precio">${precioNum.toLocaleString('es-CO')}</span>
                    <div className="control-cantidad">
                      <button 
                        className="btn-cantidad btn-disminuir" 
                        onClick={() => disminuirCantidad(indice)}
                      >
                        -
                      </button>
                      <span className="numero-cantidad">{producto.cantidad}</span>
                      <button 
                        className="btn-cantidad btn-aumentar" 
                        onClick={() => aumentarCantidad(indice)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
                <div className="acciones-producto">
                  <button className="btn-accion-carrito btn-aceptar">
                    <i className="fa-solid fa-check"></i>
                  </button>
                  <button 
                    className="btn-accion-carrito btn-eliminar" 
                    onClick={() => eliminarProducto(indice)}
                  >
                    <i className="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </section>

      {/* Sección del resumen de compra */}
      <section className="resumen">
        <div className="datos">
          <h3 id="cantidad">Productos: {cantidadTotal}</h3>
          <h2 id="total">Total: ${totalGeneral.toLocaleString('es-CO')}</h2>
        </div>
        <Link to="/login" style={{ textDecoration: 'none' }}>
          <button id="comprar">Finalizar Compra</button>
        </Link>
      </section>

      {/* Botón flotante de WhatsApp */}
      <a href="https://wa.me/573332333347?text=Hola%20Tres%20Corazones%E2%99%A5" className="whatsapp-btn-container" target="_blank" rel="noreferrer">
        <div className="whatsapp-btn"><i className="fab fa-whatsapp"></i></div>
      </a>
    </div>
  );
}

export default Carrito;