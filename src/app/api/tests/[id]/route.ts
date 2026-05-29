import { NotFoundError } from '@/shared/api/errors'
import { ok } from '@/shared/api/response'
import { withErrorHandler } from '@/shared/api/with-error-handler'
import { getTestDetails } from '@/shared/services/test.service'

export const GET = withErrorHandler(
	async (_req: Request, ctx: { params: Promise<{ id: string }> }) => {
		const { id } = await ctx.params
		const test = await getTestDetails(Number(id))
		if (!test) throw new NotFoundError('Test not found')
		return ok(test)
	}
)
