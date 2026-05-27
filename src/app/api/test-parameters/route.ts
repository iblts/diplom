import { ok } from '@/shared/api/response'
import { createTestParameterSchema } from '@/shared/api/schemas/test-parameter.schema'
import { validateBody } from '@/shared/api/validate'
import { withErrorHandler } from '@/shared/api/with-error-handler'
import {
	createTestParameter,
	getTestParameters,
} from '@/shared/services/reference.service'

export const GET = withErrorHandler(async (req: Request) => {
	const url = new URL(req.url)
	const testTypeId = url.searchParams.get('testTypeId')
	return ok(await getTestParameters(testTypeId ? Number(testTypeId) : undefined))
})

export const POST = withErrorHandler(async (req: Request) => {
	const data = await validateBody(req, createTestParameterSchema)
	return ok(await createTestParameter(data))
})
