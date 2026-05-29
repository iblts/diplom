import { createSampleSchema } from '@/shared/api/schemas/sample.schema'
import { z } from 'zod'

export const createSampleFormSchema = createSampleSchema

export type CreateSampleInput = z.infer<typeof createSampleFormSchema>
