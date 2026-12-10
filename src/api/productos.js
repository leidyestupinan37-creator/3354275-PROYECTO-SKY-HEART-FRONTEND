
const URL = "http://localhost:8080/api/productos";

// Consultar todos los productos
export const obtenerProductos = async (signal) => {
  const response = await fetch(URL, { signal });

  if (!response.ok) {
    throw new Error("Error al consultar los productos");
  }

  return await response.json();
};

// Consultar producto por ID
export const obtenerProductoPorId = async (id, signal) => {
  const response = await fetch(`${URL}/${id}`, { signal });

  if (!response.ok) {
    throw new Error("Error al consultar el producto");
  }

  return await response.json();
};

// Consultar categorías
export const obtenerCategorias = async (signal) => {
  const response = await fetch("http://localhost:8080/api/categorias", { signal });

  if (!response.ok) {
    throw new Error("Error al consultar las categorías");
  }

  return await response.json();
};
