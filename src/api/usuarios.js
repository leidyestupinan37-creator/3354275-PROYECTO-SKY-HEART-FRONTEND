
const URL = "http://localhost:8080/api/usuarios";

// Consultar todos los usuarios
export const obtenerUsuarios = async (signal) => {
  const response = await fetch(URL, { signal });

  if (!response.ok) {
    throw new Error("Error al consultar los usuarios");
  }

  return await response.json();
};
