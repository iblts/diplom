import { z } from 'zod'

export const createMaterialTypeSchema = z.object({
	categoryId: z.number().int().positive(),
	name: z.string().min(2),
})

export type CreateMaterialTypeDTO = z.infer<typeof createMaterialTypeSchema>
