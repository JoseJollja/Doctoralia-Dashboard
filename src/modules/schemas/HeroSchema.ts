import z from 'zod';

export const HeroSchema = z.object({
  type: z.enum(['in-person', 'online']).default('in-person'),
  specialty: z.string().min(1, 'La especialidad es requerida'),
  location: z.string().optional(),
});

export type HeroSchemaType = z.infer<typeof HeroSchema>;
