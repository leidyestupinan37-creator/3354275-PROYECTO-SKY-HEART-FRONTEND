import { useState, useEffect, useCallback } from "react";
import {
  listarInventarioBodega,
  guardarRegistroBodega,
  editarRegistroBodega,
  borrarRegistroBodega,
} from "../../../services/bodegaService";
import { mockBodega } from "../../../data/mockData";

export const useBodegaModulo = () => {
  const [registros, setRegistros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cargarBodega = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await listarInventarioBodega();
      setRegistros(Array.isArray(data) ? data : mockBodega);
    } catch (err) {
      setError(err?.message || "No se pudo cargar el inventario de bodega.");
      setRegistros(mockBodega);
    } finally {
      setLoading(false);
    }
  }, []);

  const crearRegistro = async (payload) => {
    await guardarRegistroBodega(payload);
    await cargarBodega();
  };

  const actualizarRegistro = async (id, payload) => {
    await editarRegistroBodega(id, payload);
    await cargarBodega();
  };

  const eliminarRegistro = async (id) => {
    await borrarRegistroBodega(id);
    await cargarBodega();
  };

  useEffect(() => {
    cargarBodega();
  }, [cargarBodega]);

  return {
    registros,
    loading,
    error,
    recargar: cargarBodega,
    crearRegistro,
    actualizarRegistro,
    eliminarRegistro,
  };
};