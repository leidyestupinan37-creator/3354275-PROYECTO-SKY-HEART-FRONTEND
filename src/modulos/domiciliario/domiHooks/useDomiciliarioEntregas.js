import { useState, useEffect, useCallback } from "react";
import { listarPedidos, editarPedido } from "../../../services/PedidosService";
import { mockPedidos } from "../../../data/mockData";

export const useDomiciliarioEntregas = () => {
  const [entregas, setEntregas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cargarEntregas = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await listarPedidos();
      setEntregas(Array.isArray(data) ? data : mockPedidos);
    } catch (err) {
      setError(err?.message || "No se pudieron cargar las entregas.");
      setEntregas(mockPedidos);
    } finally {
      setLoading(false);
    }
  }, []);

  const actualizarEstadoEntrega = async (pedidoId, nuevoEstado) => {
    await editarPedido(pedidoId, { estado: nuevoEstado });
    await cargarEntregas();
  };

  useEffect(() => {
    cargarEntregas();
  }, [cargarEntregas]);

  return {
    entregas,
    loading,
    error,
    recargar: cargarEntregas,
    actualizarEstadoEntrega,
  };
};