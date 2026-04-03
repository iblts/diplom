import { ok } from '@/shared/api/response'
import { createProductSchema } from '@/shared/api/schemas/product.schema'
import { validateBody } from '@/shared/api/validate'
import { withErrorHandler } from '@/shared/api/with-error-handler'
import { createProduct, getProducts } from '@/shared/services/product.service'

export const POST = withErrorHandler(async (req: Request) => {
	const data = await validateBody(req, createProductSchema)

	const product = await createProduct(data)

	return ok(product)
})

export const GET = withErrorHandler(async request => {
	const searchParams = request.nextUrl.searchParams
	const query = searchParams.get('query')

	const products = await getProducts(query)

	return ok(products)
})
