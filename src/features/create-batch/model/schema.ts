import { z } from 'zod'

export const createBatchSchema = z.object({
	rawMaterial: z.string().min(2),
	productionDate: z.string(),
})

export type CreateBatchInput = z.infer<typeof createBatchSchema>
