import { z } from 'zod'

export const createMaterialCategorySchema = z.object({
	name: z.string().min(2),
})

export type CreateMaterialCategoryDTO = z.infer<
	typeof createMaterialCategorySchema
>
