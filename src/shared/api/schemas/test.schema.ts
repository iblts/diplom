import { z } from 'zod'

export const createTestSchema = z.object({
	productId: z.number().int().positive(),

	strength: z.number().min(0),

	weight: z.number().min(0),

	width: z.number().min(0),

	height: z.number().min(0),

	depth: z.number().min(0),
})

export type CreateTestDTO = z.infer<typeof createTestSchema>
