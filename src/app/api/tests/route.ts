import { ok } from '@/shared/api/response'
import { createTestSchema } from '@/shared/api/schemas/test.schema'
import { validateBody } from '@/shared/api/validate'
import { withErrorHandler } from '@/shared/api/with-error-handler'
import { createTest } from '@/shared/services/test.service'

export const POST = withErrorHandler(async (req: Request) => {
	const data = await validateBody(req, createTestSchema)

	const result = await createTest(data)

	return ok(result)
})
