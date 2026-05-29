import { z } from 'zod'
import { normativeSchema } from './normative.schema'

export const createTestParameterSchema = z.object({
	testTypeId: z.number().int().positive(),
	unitId: z.number().int().positive(),
	name: z.string().min(2),
	normative: normativeSchema.optional(),
})

export type CreateTestParameterDTO = z.infer<typeof createTestParameterSchema>
