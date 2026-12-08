import { useState, useEffect, useCallback } from "react";
import { listarPedidosCliente } from "../../../services/pedidoService";
import { mockPedidos } from "../../../data/mockData";

export const useClientePedidos = (clienteId) => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cargarPedidos = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = clienteId ? await listarPedidosCliente(clienteId) : [];
      setPedidos(Array.isArray(data) ? data : mockPedidos);
    } catch (err) {
      setError(err?.message || "No se pudieron cargar tus pedidos.");
      setPedidos(mockPedidos);
    } finally {
      setLoading(false);
    }
  }, [clienteId]);

  useEffect(() => {
    cargarPedidos();
  }, [cargarPedidos]);

  return { pedidos, loading, error, recargar: cargarPedidos };
};