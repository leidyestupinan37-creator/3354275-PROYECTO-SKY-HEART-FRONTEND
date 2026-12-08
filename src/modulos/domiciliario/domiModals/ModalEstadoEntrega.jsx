import { useState, useEffect } from "react";

export default function ModalEstadoEntrega({ entrega, onCerrar, onConfirmar }) {
  const [estado, setEstado] = useState("En camino");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (entrega?.estado) {
      setEstado(entrega.estado);
    }
  }, [entrega]);

  if (!entrega) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGuardando(true);
    try {
      await onConfirmar(entrega.id, estado);
      onCerrar();
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h3>Actualizar entrega #{entrega.id}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Estado de entrega</label>
            <select value={estado} onChange={(e) => setEstado(e.target.value)}>
              <option value="En preparación">En preparación</option>
              <option value="En camino">En camino</option>
              <option value="Entregado">Entregado</option>
            </select>
          </div>
          <div className="modal-acciones">
            <button type="button" onClick={onCerrar} disabled={guardando}>
              Cancelar
            </button>
            <button type="submit" disabled={guardando}>
              {guardando ? "Guardando..." : "Confirmar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}