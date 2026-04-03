import { z } from 'zod'

export const createProductSchema = z.object({
	batchId: z.number().int().positive(),

	productTypeId: z.number().int().positive(),
})

export type CreateProductDTO = z.infer<typeof createProductSchema>
