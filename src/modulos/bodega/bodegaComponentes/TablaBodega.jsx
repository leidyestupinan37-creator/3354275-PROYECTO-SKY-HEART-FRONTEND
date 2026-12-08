export default function TablaBodega({
  registros = [],
  onEditar,
  onEliminar,
}) {
  if (!registros.length) {
    return <p className="tabla-vacia">No hay registros de bodega disponibles.</p>;
  }

  return (
    <div className="tabla-wrapper">
      <table className="tabla-bodega">
        <thead>
          <tr>
            <th>Código</th>
            <th>Nombre</th>
            <th>Ocupación / Capacidad</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {registros.map((item) => (
            <tr key={item.id}>
              <td>{item.codigo}</td>
              <td>{item.nombre}</td>
              <td>
                {item.ocupacion ?? 0} / {item.capacidad ?? 0}
              </td>
              <td>{item.estado || "Activa"}</td>
              <td>
                <button type="button" onClick={() => onEditar?.(item)}>
                  Editar
                </button>
                <button type="button" onClick={() => onEliminar?.(item.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}