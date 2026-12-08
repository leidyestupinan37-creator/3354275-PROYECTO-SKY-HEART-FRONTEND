import { useState, useEffect, useCallback } from "react";
import { listarInventarioBodega } from "../../../services/bodegaService";
import { listarPedidos } from "../../../services/PedidosService";
import { mockBodega, mockPedidos } from "../../../data/mockData";

export const useAdminPanel = () => {
  const [bodega, setBodega] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cargarPanel = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [resBodega, resPedidos] = await Promise.all([
        listarInventarioBodega(),
        listarPedidos(),
      ]);
      setBodega(Array.isArray(resBodega) ? resBodega : mockBodega);
      setPedidos(Array.isArray(resPedidos) ? resPedidos : mockPedidos);
    } catch (err) {
      setError(err?.message || "No se pudieron cargar los datos del panel.");
      setBodega(mockBodega);
      setPedidos(mockPedidos);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarPanel();
  }, [cargarPanel]);

  return { bodega, pedidos, loading, error, recargar: cargarPanel };
};