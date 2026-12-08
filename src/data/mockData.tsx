// Datos mock para demostración en Sky Heart

export const mockProductos = [
  {
    id: 1,
    nombre: "Agenda Pastel Sky",
    categoria: "Agendas",
    precio: 45000,
    stock: 25,
    estado: "Disponible",
  },
  {
    id: 2,
    nombre: "Termo Térmico Lavanda",
    categoria: "Termos",
    precio: 58000,
    stock: 14,
    estado: "Disponible",
  },
  {
    id: 3,
    nombre: "Mug Corazón Cerámica",
    categoria: "Mugs",
    precio: 28000,
    stock: 8,
    estado: "Bajo stock",
  },
  {
    id: 4,
    nombre: "Vela Aromática Vainilla",
    categoria: "Velas",
    precio: 32000,
    stock: 0,
    estado: "Agotado",
  },
];

export const mockPedidos = [
  {
    id: 101,
    cliente: "Valentina Gómez",
    fecha: "2026-12-05",
    total: 73000,
    estado: "En preparación",
    domiciliario: "Andrés Ruiz",
  },
  {
    id: 102,
    cliente: "Mateo Rojas",
    fecha: "2026-12-06",
    total: 58000,
    estado: "En camino",
    domiciliario: "Camila Castro",
  },
  {
    id: 103,
    cliente: "Sofía Herrera",
    fecha: "2026-12-07",
    total: 45000,
    estado: "Entregado",
    domiciliario: "Andrés Ruiz",
  },
];

export const mockBodega = [
  {
    id: 1,
    codigo: "BOD-01",
    nombre: "Bodega Principal Fontibón",
    capacidad: 500,
    ocupacion: 310,
    estado: "Activa",
  },
  {
    id: 2,
    codigo: "BOD-02",
    nombre: "Bodega Auxiliar Restrepo",
    capacidad: 250,
    ocupacion: 195,
    estado: "Activa",
  },
];

export const mockDomiciliarios = [
  {
    id: 1,
    nombre: "Andrés Ruiz",
    telefono: "3104567890",
    vehiculo: "Moto",
    zona: "Fontibón",
    estado: "Activo",
  },
  {
    id: 2,
    nombre: "Camila Castro",
    telefono: "3159876543",
    vehiculo: "Moto",
    zona: "Chapinero / Teusaquillo",
    estado: "En ruta",
  },
];

export const mockUsuarios = [
  {
    id: 1,
    nombre: "Admin Sky Heart",
    username: "admin",
    email: "admin@skyheart.com",
    rol: "ROLE_ADMIN",
  },
  {
    id: 2,
    nombre: "Encargado Bodega",
    username: "bodega",
    email: "bodega@skyheart.com",
    rol: "ROLE_BODEGA",
  },
  {
    id: 3,
    nombre: "Repartidor Sky",
    username: "domiciliario",
    email: "domiciliario@skyheart.com",
    rol: "ROLE_DOMICILIARIO",
  },
];