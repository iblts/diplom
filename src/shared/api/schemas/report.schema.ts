import { z } from 'zod'

export const generateReportSchema = z.object({
	batchId: z.number().int().positive(),
})

export type GenerateReportDTO = z.infer<typeof generateReportSchema>

export const reportSummaryItemSchema = z.object({
	parameter: z.string(),
	unit: z.string(),
	gost: z.string(),
	normative: z.object({
		min: z.number().nullable(),
		max: z.number().nullable(),
	}),
	actual: z.number(),
	deviation: z.number().nullable(),
	isPassed: z.boolean(),
})
