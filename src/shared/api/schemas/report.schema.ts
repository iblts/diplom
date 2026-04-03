import { z } from 'zod'

export const generateReportSchema = z.object({
	batchId: z.number().int().positive(),
})

export type GenerateReportDTO = z.infer<typeof generateReportSchema>
