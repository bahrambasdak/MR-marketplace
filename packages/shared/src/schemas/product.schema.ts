import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(2).max(150),
  description: z.string().max(2000).optional(),
  brandId: z.uuid().optional(),
  categoryId: z.uuid(),
});

export type CreateProductInput = z.infer<
  typeof createProductSchema
>;