export default function ModalDetallePedido({ pedido, onCerrar }) {
  if (!pedido) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h3>Detalle del pedido #{pedido.id}</h3>
        <p>
          <strong>Estado:</strong> {pedido.estado || "Pendiente"}
        </p>
        <p>
          <strong>Fecha:</strong> {pedido.fecha || "—"}
        </p>
        <p>
          <strong>Total:</strong> {pedido.total ?? 0}
        </p>
        {pedido.direccion && (
          <p>
            <strong>Dirección:</strong> {pedido.direccion}
          </p>
        )}
        {pedido.domiciliario && (
          <p>
            <strong>Domiciliario:</strong> {pedido.domiciliario}
          </p>
        )}
        <div className="modal-acciones">
          <button type="button" onClick={onCerrar}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}