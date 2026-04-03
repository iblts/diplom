import { z } from 'zod'

export const createProductSchema = z.object({
	name: z.string(),
	batchId: z.number(),
})

export type CreateProductInput = z.infer<typeof createProductSchema>
