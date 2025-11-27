import z from 'zod';

export const HeroSchema = z.object({
  specialty: z.string().min(1, 'La especialidad es requerida'),
  location: z.string().min(1, 'La ubicación es requerida'),
});

export type HeroSchemaType = z.infer<typeof HeroSchema>;
