export default function TablaEntregas({ entregas = [], onCambiarEstado }) {
  if (!entregas.length) {
    return <p className="tabla-vacia">No tienes entregas asignadas por el momento.</p>;
  }

  return (
    <div className="tabla-wrapper">
      <table className="tabla-domiciliario">
        <thead>
          <tr>
            <th>Pedido #</th>
            <th>Cliente</th>
            <th>Dirección</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {entregas.map((entrega) => (
            <tr key={entrega.id}>
              <td>#{entrega.id}</td>
              <td>{entrega.cliente || "Cliente"}</td>
              <td>{entrega.direccion || "—"}</td>
              <td>{entrega.estado || "Pendiente"}</td>
              <td>
                <button type="button" onClick={() => onCambiarEstado?.(entrega)}>
                  Actualizar estado
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}