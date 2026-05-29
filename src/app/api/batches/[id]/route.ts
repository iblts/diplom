import { NotFoundError } from '@/shared/api/errors'
import { ok } from '@/shared/api/response'
import { withErrorHandler } from '@/shared/api/with-error-handler'
import { getBatchDetails } from '@/shared/services/batch.service'

export const GET = withErrorHandler(
	async (_req: Request, ctx: { params: Promise<{ id: string }> }) => {
		const { id } = await ctx.params
		const batch = await getBatchDetails(Number(id))
		if (!batch) throw new NotFoundError('Batch not found')
		return ok(batch)
	}
)
