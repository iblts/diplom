import { ok } from '@/shared/api/response'
import { createMaterialCategorySchema } from '@/shared/api/schemas/material-category.schema'
import { validateBody } from '@/shared/api/validate'
import { withErrorHandler } from '@/shared/api/with-error-handler'
import {
	createMaterialCategory,
	getMaterialCategories,
} from '@/shared/services/reference.service'

export const revalidate = 60

export const GET = withErrorHandler(async () =>
	ok(await getMaterialCategories())
)

export const POST = withErrorHandler(async (req: Request) => {
	const data = await validateBody(req, createMaterialCategorySchema)
	return ok(await createMaterialCategory(data.name))
})
