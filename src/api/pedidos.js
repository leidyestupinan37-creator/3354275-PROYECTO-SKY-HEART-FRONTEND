
const URL = "http://localhost:8080/api/pedidos";

// Consultar todos los pedidos
export const obtenerPedidos = async (signal) => {
  const response = await fetch(URL, { signal });

  if (!response.ok) {
    throw new Error("Error al consultar los pedidos");
  }

  return await response.json();
};

// Crear un pedido
export const crearPedido = async (pedidoPayload) => {
  const response = await fetch(URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(pedidoPayload),
  });

  if (!response.ok) {
    throw new Error("Error al crear el pedido");
  }

  return await response.json();
};
