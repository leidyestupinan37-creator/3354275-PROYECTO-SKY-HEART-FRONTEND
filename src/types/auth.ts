export interface LoginRequest {
  user: string;
  pass: string;
}

export interface UsuarioAuthResponse {
  id: number;
  usuarioId: number;
  correoUsuario: string;
  user: string;
  token?: string;
  tipoToken?: string;
  habilitado: boolean;
  intentosFallidos?: number;
  bloqueadoHasta?: string | null;
  roles: string[];
}

export interface RegisterData {
  nombre: string;
  apellido: string;
  documento: {
    tipo: string;
    numero: string;
  };
  direccion: {
    calle: string;
    ciudad: string;
    pais: string;
    codigoPostal: string;
  };
  email: string;
  usuario: string;
  password: string;
  roles: string[];
}