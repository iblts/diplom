import { z } from 'zod'

export const createTestResultInputSchema = z.object({
	parameterId: z.number().int().positive(),
	value: z.number(),
})

export const createTestSchema = z.object({
	sampleId: z.number().int().positive(),
	testTypeId: z.number().int().positive(),
	results: z.array(createTestResultInputSchema).min(1),
})

export type CreateTestDTO = z.infer<typeof createTestSchema>
