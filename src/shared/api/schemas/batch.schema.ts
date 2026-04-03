import { z } from 'zod'

export const createBatchSchema = z.object({
	rawMaterial: z.string().min(2, 'Raw material too short'),

	productionDate: z.string().datetime(),
})

export type CreateBatchDTO = z.infer<typeof createBatchSchema>
