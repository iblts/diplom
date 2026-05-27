import { ok } from '@/shared/api/response'
import { createBatchSchema } from '@/shared/api/schemas/batch.schema'
import { validateBody } from '@/shared/api/validate'
import { withErrorHandler } from '@/shared/api/with-error-handler'
import { createBatch, getBatches } from '@/shared/services/batch.service'

export const POST = withErrorHandler(async (req: Request) => {
	const data = await validateBody(req, createBatchSchema)

	const batch = await createBatch({
		rawMaterialId: data.rawMaterialId,
		productionDate: new Date(data.productionDate),
	})

	return ok(batch)
})

export const GET = withErrorHandler(async () => {
	const batches = await getBatches()

	return ok(batches)
})
