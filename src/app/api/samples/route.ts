import { ok } from '@/shared/api/response'
import { createSampleSchema } from '@/shared/api/schemas/sample.schema'
import { validateBody } from '@/shared/api/validate'
import { withErrorHandler } from '@/shared/api/with-error-handler'
import { createSample, getSamples } from '@/shared/services/sample.service'

export const GET = withErrorHandler(async (req: Request) => {
	const url = new URL(req.url)
	const batchId = url.searchParams.get('batchId')
	const materialTypeId = url.searchParams.get('materialTypeId')

	return ok(
		await getSamples({
			batchId: batchId ? Number(batchId) : undefined,
			materialTypeId: materialTypeId ? Number(materialTypeId) : undefined,
		})
	)
})

export const POST = withErrorHandler(async (req: Request) => {
	const data = await validateBody(req, createSampleSchema)
	return ok(await createSample(data))
})
