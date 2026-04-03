import type z from 'zod'
import { ValidationError } from './errors'

export async function validateBody<T>(
	req: Request,
	schema: z.ZodType<T>
): Promise<T> {
	const body = await req.json()

	const result = schema.safeParse(body)

	if (!result.success) {
		const message = result.error.issues.map(e => e.message).join(', ')

		throw new ValidationError(message)
	}

	return result.data
}
