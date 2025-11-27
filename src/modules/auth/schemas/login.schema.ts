import z from 'zod';

export const AuthSchema = z.object({
  username: z.string().min(1, 'El usuario es obligatorio'),
  password: z.string().min(1, 'La contraseña es obligatoria'),
});

export type AuthSchemaType = z.infer<typeof AuthSchema>;
