import { ok } from '@/shared/api/response'
import { createTestTypeSchema } from '@/shared/api/schemas/test-type.schema'
import { validateBody } from '@/shared/api/validate'
import { withErrorHandler } from '@/shared/api/with-error-handler'
import { createTestType, getTestTypes } from '@/shared/services/reference.service'

export const GET = withErrorHandler(async (req: Request) => {
	const url = new URL(req.url)
	const materialTypeId = url.searchParams.get('materialTypeId')
	return ok(await getTestTypes(materialTypeId ? Number(materialTypeId) : undefined))
})

export const POST = withErrorHandler(async (req: Request) => {
	const data = await validateBody(req, createTestTypeSchema)
	return ok(await createTestType(data))
})
