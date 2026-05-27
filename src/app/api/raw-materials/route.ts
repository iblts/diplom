import { ok } from '@/shared/api/response'
import { withErrorHandler } from '@/shared/api/with-error-handler'
import { getRawMaterials } from '@/shared/services/reference.service'

export const GET = withErrorHandler(async (req: Request) => {
	const url = new URL(req.url)
	const query = url.searchParams.get('query')
	return ok(await getRawMaterials(query))
})
