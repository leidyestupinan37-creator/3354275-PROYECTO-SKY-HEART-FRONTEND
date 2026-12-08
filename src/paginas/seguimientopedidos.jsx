import React, { useState } from 'react';
import Navbar from "../componentes/Navbar";
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";
import { Texto } from "../componentes/texto.jsx";
import '../styles/seguimientopedidos.css';

export default function SeguimientoPedidos() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Estados iniciales de las etapas logísticas
  const [pedidos, setPedidos] = useState({
    1: {
      cargando: false,
      indiceEtapaActual: 2, // Comienza en "En tránsito internacional" (índice 2)
      etapas: [
        { id: 1, titulo: 'Pedido confirmado y empacado', fecha: '12 Jun - 08:00', completado: true },
        { id: 2, titulo: 'Llegada al centro de clasificación y aeropuerto de salida', fecha: '13 Jun - 14:30', completado: true },
        { id: 3, titulo: 'En tránsito internacional (Vuelo en curso)', fecha: '14 Jun - 22:15', completado: true, actual: true },
        { id: 4, titulo: 'Llegada a aduana del país de destino', fecha: 'Pendiente', completado: false, actual: false },
        { id: 5, titulo: 'En ruta con el repartidor local', fecha: 'Pendiente', completado: false, actual: false },
        { id: 6, titulo: 'Pedido Entregado', fecha: 'Pendiente', completado: false, actual: false }
      ]
    },
    2: {
      cargando: false,
      indiceEtapaActual: 4, // Comienza en "En ruta de entrega" (índice 4)
      etapas: [
        { id: 1, titulo: 'Pedido confirmado y empacado', fecha: '15 Jun - 09:10', completado: true },
        { id: 2, titulo: 'Llegada al centro de clasificación y aeropuerto de salida', fecha: '16 Jun - 11:00', completado: true },
        { id: 3, titulo: 'En tránsito internacional (Vuelo en curso)', fecha: '17 Jun - 03:20', completado: true },
        { id: 4, titulo: 'Liberado de aduana local', fecha: '18 Jun - 16:45', completado: true },
        { id: 5, titulo: 'En ruta de entrega final hacia tu hogar', fecha: 'Hoy - 08:30', completado: true, actual: true },
        { id: 6, titulo: 'Pedido Entregado', fecha: 'Estimado hoy', completado: false, actual: false }
      ]
    }
  });

  // Función para simular el avance de movimiento en tiempo real al hacer clic
  const avanzarEtapa = (id) => {
    setPedidos(prev => {
      const pedidoActual = prev[id];
      const siguienteIndice = pedidoActual.indiceEtapaActual + 1;

      // Si ya llegó al final (última etapa), no hace nada más
      if (siguienteIndice >= pedidoActual.etapas.length) {
        return prev;
      }

      setPedidos(p => ({ ...p, [id]: { ...p[id], cargando: true } }));

      setTimeout(() => {
        setPedidos(p => {
          const target = p[id];
          const nuevasEtapas = target.etapas.map((etapa, idx) => {
            if (idx === target.indiceEtapaActual) {
              return { ...etapa, actual: false, completado: true }; // La anterior deja de ser la actual y se marca completada
            }
            if (idx === target.indiceEtapaActual + 1) {
              return { ...etapa, actual: true, completado: true, fecha: '¡Actualizado ahora!' }; // La nueva pasa a ser la actual
            }
            return etapa;
          });

          return {
            ...p,
            [id]: {
              cargando: false,
              indiceEtapaActual: target.indiceEtapaActual + 1,
              etapas: nuevasEtapas
            }
          };
        });
      }, 1500);

      return prev;
    });
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <style>{`
        :root {
            --h1-size: 2rem;      
            --h2-size: 1.5rem;    
            --h3-size: 1.375rem;   
            --body-size: 1.05rem;    
            --small-size: 0.875rem;
            --font-heading: 'Playfair Display', serif;
            --font-body: 'Poppins', sans-serif;
        }

        body { 
            font-family: var(--font-body); 
            font-size: var(--body-size); 
            font-weight: 400; 
            background-color: #F4EFE6;
        }

        h1 { font-family: var(--font-heading); font-size: var(--h1-size); font-weight: 700; }
        h3 { font-family: var(--font-heading); font-size: var(--h3-size); font-weight: 600; }

        .timeline-container {
            margin-top: 20px;
            padding-left: 15px;
            border-left: 2px dashed #B29FE4;
        }

        .timeline-step {
            position: relative;
            margin-bottom: 22px;
            padding-left: 20px;
        }

        .timeline-step::before {
            content: '';
            position: absolute;
            left: -8px;
            top: 4px;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background-color: #dcd6d0;
            transition: all 0.3s ease;
        }

        .timeline-step.completado::before {
            background-color: #2d8a5f;
        }

        .timeline-step.actual::before {
            background-color: #CBB387;
            box-shadow: 0 0 0 5px rgba(203, 179, 135, 0.35);
            transform: scale(1.1);
        }

        .timeline-title {
            font-size: 0.95rem;
            font-weight: 500;
            color: #6c757d;
        }

        .timeline-step.completado .timeline-title {
            color: #3D334E;
        }

        .timeline-step.actual .timeline-title {
            color: #9f7d0a;
            font-weight: 700;
        }

        .timeline-date {
            font-size: 0.8rem;
            color: #8a7c91;
            margin-top: 2px;
        }
      `}</style>

      <Navbar />

      <main className="container my-5 flex-grow-1">
        <section className="text-center mb-5">
          <Texto variant="h1">Seguimiento de Pedidos</Texto>
          <Texto variant="body" className="text-muted">Rastrea interactivamente cada etapa de tu paquete en tiempo real.</Texto>
        </section>

        {/* Pedido 1 */}
        <div className="card pedido-card mb-4 p-4 shadow-sm border-0 rounded-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0"><i className="fa-solid fa-box-open text-muted me-2"></i>Pedido: #12345</h5>
            <span className="badge bg-warning text-dark">En tránsito</span>
          </div>
          <div className="row align-items-center">
            <div className="col-md-2 text-center fs-1">🎁</div>
            <div className="col-md-6">
              <Texto variant="small" className="mb-1 text-muted">Realizado el: 12/06/2026</Texto>
              <Texto variant="h3">Cajita Emociones</Texto>
              <strong>Total: $40.000</strong>
            </div>
            <div className="col-md-4 text-md-end mt-3 mt-md-0">
              <button 
                className="btn btn-outline-dark rounded-pill px-4" 
                onClick={() => avanzarEtapa(1)} 
                disabled={pedidos[1].cargando || pedidos[1].indiceEtapaActual >= pedidos[1].etapas.length - 1}
              >
                {pedidos[1].cargando ? (
                  <><i className="fas fa-spinner fa-spin"></i> Sincronizando...</>
                ) : pedidos[1].indiceEtapaActual >= pedidos[1].etapas.length - 1 ? (
                  'Pedido Entregado'
                ) : (
                  'Simular Siguiente Etapa'
                )}
              </button>
            </div>
          </div>

          {/* Línea de tiempo interactiva */}
          <div className="timeline-container mt-4">
            {pedidos[1].etapas.map((etapa) => (
              <div key={etapa.id} className={`timeline-step ${etapa.completado ? 'completado' : ''} ${etapa.actual ? 'actual' : ''}`}>
                <div className="timeline-title">
                  {etapa.actual && <i className="fa-solid fa-plane-departure me-2 text-warning"></i>}
                  {etapa.completado && !etapa.actual && <i className="fa-solid fa-check text-success me-2" style={{ fontSize: '0.8rem' }}></i>}
                  {etapa.titulo}
                </div>
                <div className="timeline-date">{etapa.fecha}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Pedido 2 */}
        <div className="card pedido-card mb-4 p-4 shadow-sm border-0 rounded-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0"><i className="fa-solid fa-box-open text-muted me-2"></i>Pedido: #12344</h5>
            <span className="badge bg-success">En reparto</span>
          </div>
          <div className="row align-items-center">
            <div className="col-md-2 text-center fs-1">🕯️</div>
            <div className="col-md-6">
              <Texto variant="small" className="mb-1 text-muted">Realizado el: 15/06/2026</Texto>
              <Texto variant="h3">Vela Sagrada Familia</Texto>
              <strong>Total: $40.000</strong>
            </div>
            <div className="col-md-4 text-md-end mt-3 mt-md-0">
              <button 
                className="btn btn-outline-dark rounded-pill px-4" 
                onClick={() => avanzarEtapa(2)} 
                disabled={pedidos[2].cargando || pedidos[2].indiceEtapaActual >= pedidos[2].etapas.length - 1}
              >
                {pedidos[2].cargando ? (
                  <><i className="fas fa-spinner fa-spin"></i> Sincronizando...</>
                ) : pedidos[2].indiceEtapaActual >= pedidos[2].etapas.length - 1 ? (
                  'Pedido Entregado'
                ) : (
                  'Simular Siguiente Etapa'
                )}
              </button>
            </div>
          </div>

          {/* Línea de tiempo interactiva */}
          <div className="timeline-container mt-4">
            {pedidos[2].etapas.map((etapa) => (
              <div key={etapa.id} className={`timeline-step ${etapa.completado ? 'completado' : ''} ${etapa.actual ? 'actual' : ''}`}>
                <div className="timeline-title">
                  {etapa.actual && <i className="fa-solid fa-motorcycle me-2 text-success"></i>}
                  {etapa.completado && !etapa.actual && <i className="fa-solid fa-check text-success me-2" style={{ fontSize: '0.8rem' }}></i>}
                  {etapa.titulo}
                </div>
                <div className="timeline-date">{etapa.fecha}</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Whatsapp />
      <Footer />
    </div>
  );
}