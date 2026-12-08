import { useState, useEffect } from "react";

export default function ModalAdminBodega({ abierto, inicial = null, onCerrar, onGuardar }) {
  const [form, setForm] = useState({
    codigo: "",
    nombre: "",
    capacidad: "",
    estado: "Activa",
  });
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (inicial) {
      setForm({
        codigo: inicial.codigo || "",
        nombre: inicial.nombre || "",
        capacidad: inicial.capacidad ?? "",
        estado: inicial.estado || "Activa",
      });
    } else {
      setForm({ codigo: "", nombre: "", capacidad: "", estado: "Activa" });
    }
  }, [inicial, abierto]);

  if (!abierto) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGuardando(true);
    try {
      await onGuardar({
        ...form,
        capacidad: Number(form.capacidad),
      });
      onCerrar();
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <h3>{inicial ? "Editar bodega" : "Nueva bodega"}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Código</label>
            <input
              name="codigo"
              value={form.codigo}
              onChange={(e) => setForm({ ...form, codigo: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Nombre</label>
            <input
              name="nombre"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Capacidad</label>
            <input
              type="number"
              name="capacidad"
              value={form.capacidad}
              onChange={(e) => setForm({ ...form, capacidad: e.target.value })}
              required
            />
          </div>
          <div className="modal-acciones">
            <button type="button" onClick={onCerrar} disabled={guardando}>
              Cancelar
            </button>
            <button type="submit" disabled={guardando}>
              {guardando ? "Guardando..." : "Guardar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}