export default function TablaAdmin({ columnas = [], filas = [], vacio = "Sin registros" }) {
  if (!filas.length) {
    return <p className="tabla-vacia">{vacio}</p>;
  }

  return (
    <div className="tabla-wrapper">
      <table className="tabla-admin">
        <thead>
          <tr>
            {columnas.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((fila, idx) => (
            <tr key={fila.id ?? idx}>
              {columnas.map((col) => (
                <td key={col.key}>
                  {col.render ? col.render(fila) : fila[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}