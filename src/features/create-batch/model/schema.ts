import { z } from 'zod'

export const createBatchSchema = z.object({
	rawMaterialId: z.number().int().positive(),
	productionDate: z.string(),
})

export type CreateBatchInput = z.infer<typeof createBatchSchema>
