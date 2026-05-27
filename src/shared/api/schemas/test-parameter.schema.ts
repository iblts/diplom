import { z } from 'zod'

export const createTestParameterSchema = z.object({
	testTypeId: z.number().int().positive(),
	unitId: z.number().int().positive(),
	name: z.string().min(2),
	normative: z
		.object({
			minValue: z.number().nullable().optional(),
			maxValue: z.number().nullable().optional(),
		})
		.optional(),
})

export type CreateTestParameterDTO = z.infer<typeof createTestParameterSchema>
