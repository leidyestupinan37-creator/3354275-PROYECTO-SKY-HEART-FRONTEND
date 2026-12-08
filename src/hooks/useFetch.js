import { useState, useEffect, useCallback } from "react";
import { requestFetch } from "../api/httpClient";

export function useFetch(endpoint, options = {}, { immediate = true, fallbackData = null } = {}) {
  const [data, setData] = useState(fallbackData);
  const [loading, setLoading] = useState(Boolean(immediate && endpoint));
  const [error, setError] = useState("");

  const ejecutar = useCallback(
    async (overrideOptions = {}) => {
      if (!endpoint) return fallbackData;

      setLoading(true);
      setError("");
      try {
        const res = await requestFetch(endpoint, {
          ...options,
          ...overrideOptions,
        });
        const valorFinal = res ?? fallbackData;
        setData(valorFinal);
        return valorFinal;
      } catch (err) {
        setError(err?.message || "Error al consultar el servidor.");
        if (fallbackData !== null) {
          setData(fallbackData);
        }
        return fallbackData;
      } finally {
        setLoading(false);
      }
    },
    [endpoint, fallbackData, options]
  );

  useEffect(() => {
    if (immediate && endpoint) {
      ejecutar();
    }
  }, [immediate, endpoint, ejecutar]);

  return {
    data,
    setData,
    loading,
    error,
    refetch: ejecutar,
  };
}