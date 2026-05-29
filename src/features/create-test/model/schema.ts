import { z } from 'zod'

export const createTestResultSchema = z.object({
	parameterId: z.number().int().positive(),
	value: z.number(),
})

export const createTestSchema = z.object({
	sampleId: z.number().int().positive(),
	testTypeId: z.number().int().positive(),
	results: z.array(createTestResultSchema).min(1),
})

export type CreateTestInput = z.infer<typeof createTestSchema>
