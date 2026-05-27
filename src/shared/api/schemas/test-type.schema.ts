import { z } from 'zod'

export const createTestTypeSchema = z.object({
	materialTypeId: z.number().int().positive(),
	gostId: z.number().int().positive(),
	name: z.string().min(2),
})

export type CreateTestTypeDTO = z.infer<typeof createTestTypeSchema>
