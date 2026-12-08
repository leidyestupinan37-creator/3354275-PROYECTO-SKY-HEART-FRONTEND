import { useState } from "react";
import HeaderDomiciliario from "./domiComponentes/HeaderDomiciliario";
import TablaEntregas from "./domiComponentes/TablaEntregas";
import ModalEstadoEntrega from "./domiModals/ModalEstadoEntrega";
import { useDomiciliarioEntregas } from "./domiHooks/useDomiciliarioEntregas";

export default function DomiciliarioOverview() {
  const {
    entregas,
    loading,
    error,
    recargar,
    actualizarEstadoEntrega,
  } = useDomiciliarioEntregas();

  const [entregaSeleccionada, setEntregaSeleccionada] = useState(null);

  return (
    <section className="domiciliario-overview">
      <HeaderDomiciliario titulo="Entregas Asignadas - Sky Heart" />

      {error && (
        <div className="alerta-error">
          <span>{error}</span>
          <button type="button" onClick={recargar}>
            Reintentar
          </button>
        </div>
      )}

      {loading ? (
        <p>Cargando entregas...</p>
      ) : (
        <TablaEntregas
          entregas={entregas}
          onCambiarEstado={(entrega) => setEntregaSeleccionada(entrega)}
        />
      )}

      <ModalEstadoEntrega
        entrega={entregaSeleccionada}
        onCerrar={() => setEntregaSeleccionada(null)}
        onConfirmar={actualizarEstadoEntrega}
      />
    </section>
  );
}