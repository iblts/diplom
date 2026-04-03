import type { NextRequest } from 'next/server'
import { ApiError } from './errors'
import { fail } from './response'

export function withErrorHandler(
	handler: (req: NextRequest) => Promise<Response>
) {
	return async (req: NextRequest) => {
		try {
			return await handler(req)
		} catch (err) {
			if (err instanceof ApiError) {
				return fail(err.message, err.status)
			}

			console.error(err)

			return fail('Internal server error', 500)
		}
	}
}
