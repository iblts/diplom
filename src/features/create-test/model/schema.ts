import { z } from 'zod'

export const createTestSchema = z.object({
	productId: z.number(),

	strength: z.number().min(0),
	weight: z.number().min(0),

	width: z.number(),
	height: z.number(),
	depth: z.number(),
})

export type CreateTestInput = z.infer<typeof createTestSchema>
