import { z } from 'zod'

export const createSampleSchema = z.object({
	batchId: z.number().int().positive(),
	materialTypeId: z.number().int().positive(),
	name: z.string().min(1),
})

export type CreateSampleDTO = z.infer<typeof createSampleSchema>
