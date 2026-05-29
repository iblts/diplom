import { z } from 'zod'

export const normativeSchema = z
	.object({
		minValue: z.number().nullable().optional(),
		maxValue: z.number().nullable().optional(),
	})
	.refine(
		normative =>
			normative.minValue === undefined ||
			normative.minValue === null ||
			normative.maxValue === undefined ||
			normative.maxValue === null ||
			normative.minValue <= normative.maxValue,
		{
			message: 'Минимальное значение не может быть больше максимального',
		}
	)

export type NormativeDTO = z.infer<typeof normativeSchema>
