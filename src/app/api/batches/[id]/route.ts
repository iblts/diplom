import { NotFoundError } from '@/shared/api/errors'
import { ok } from '@/shared/api/response'
import { withErrorHandler } from '@/shared/api/with-error-handler'
import { getBatchDetails } from '@/shared/services/batch.service'

export const GET = withErrorHandler(
	async (_req: Request, ctx: { params: { id: string } }) => {
	const id = Number(ctx.params.id)
	const batch = await getBatchDetails(id)
	if (!batch) throw new NotFoundError('Batch not found')
	return ok(batch)
	}
)
