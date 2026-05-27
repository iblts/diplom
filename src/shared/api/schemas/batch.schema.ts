import { z } from 'zod'

export const createBatchSchema = z.object({
	rawMaterialId: z.number().int().positive(),
	productionDate: z.string().datetime(),
})

export type CreateBatchDTO = z.infer<typeof createBatchSchema>
