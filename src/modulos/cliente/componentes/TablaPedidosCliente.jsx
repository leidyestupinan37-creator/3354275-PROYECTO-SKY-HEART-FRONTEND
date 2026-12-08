export default function TablaPedidosCliente({ pedidos = [], onVerDetalle }) {
  if (!pedidos.length) {
    return <p className="tabla-vacia">Aún no tienes pedidos registrados.</p>;
  }

  return (
    <div className="tabla-wrapper">
      <table className="tabla-cliente">
        <thead>
          <tr>
            <th>Pedido #</th>
            <th>Fecha</th>
            <th>Estado</th>
            <th>Total</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map((pedido) => (
            <tr key={pedido.id}>
              <td>#{pedido.id}</td>
              <td>{pedido.fecha || "—"}</td>
              <td>{pedido.estado || "Pendiente"}</td>
              <td>{pedido.total ?? 0}</td>
              <td>
                <button type="button" onClick={() => onVerDetalle?.(pedido)}>
                  Ver detalle
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}