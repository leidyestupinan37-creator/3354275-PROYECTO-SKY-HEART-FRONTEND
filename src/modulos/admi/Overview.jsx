import HeaderAdmin from "./componentes/HeaderAdmin";
import TablaAdmin from "./componentes/TablaAdmin";
import { useAdminPanel } from "./hooks/useAdminPanel";

export default function Overview() {
  const { bodega, pedidos, loading, error, recargar } = useAdminPanel();

  const columnasPedidos = [
    { key: "id", label: "#" },
    { key: "cliente", label: "Cliente" },
    { key: "estado", label: "Estado" },
    { key: "total", label: "Total" },
  ];

  return (
    <section className="admin-overview">
      <HeaderAdmin titulo="Resumen Sky Heart" />

      {error && (
        <div className="alerta-error">
          <span>{error}</span>
          <button type="button" onClick={recargar}>Reintentar</button>
        </div>
      )}

      {loading ? (
        <p>Cargando resumen...</p>
      ) : (
        <>
          <div className="kpis-grid">
            <div className="kpi-card">
              <span>Bodegas activas</span>
              <strong>{bodega.length}</strong>
            </div>
            <div className="kpi-card">
              <span>Pedidos registrados</span>
              <strong>{pedidos.length}</strong>
            </div>
          </div>

          <h3>Últimos pedidos</h3>
          <TablaAdmin columnas={columnasPedidos} filas={pedidos} />
        </>
      )}
    </section>
  );
}