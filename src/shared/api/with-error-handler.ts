import { ApiError } from './errors'
import { fail } from './response'

export function withErrorHandler<TArgs extends unknown[]>(
	handler: (...args: TArgs) => Promise<Response>
) {
	return async (...args: TArgs) => {
		try {
			return await handler(...args)
		} catch (err) {
			if (err instanceof ApiError) {
				return fail(err.message, err.status)
			}

			console.error(err)

			return fail('Internal server error', 500)
		}
	}
}
