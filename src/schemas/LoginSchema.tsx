import { z } from "zod";

export const loginSchema = z.object({
  identificador: z
    .string()
    .trim()
    .min(3, "El usuario o correo es obligatorio (mínimo 3 caracteres)"),
  password: z
    .string()
    .min(6, "La contraseña debe tener mínimo 6 caracteres"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export function validarLoginForm(values: unknown): {
  valido: boolean;
  errores: Record<string, string>;
  data: LoginFormData | null;
} {
  const resultado = loginSchema.safeParse(values);

  if (resultado.success) {
    return { valido: true, errores: {}, data: resultado.data };
  }

  const errores: Record<string, string> = {};

  for (const issue of resultado.error.issues) {
    const rawKey = issue.path[0];
    if (rawKey !== undefined && rawKey !== null) {
      const campo = String(rawKey);
      if (!errores[campo]) {
        errores[campo] = issue.message;
      }
    }
  }

  return { valido: false, errores, data: null };
}