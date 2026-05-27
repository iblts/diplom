import { ok } from '@/shared/api/response'
import { createMaterialTypeSchema } from '@/shared/api/schemas/material-type.schema'
import { validateBody } from '@/shared/api/validate'
import { withErrorHandler } from '@/shared/api/with-error-handler'
import {
	createMaterialType,
	getMaterialTypes,
} from '@/shared/services/reference.service'

export const GET = withErrorHandler(async (req: Request) => {
	const url = new URL(req.url)
	const categoryId = url.searchParams.get('categoryId')
	return ok(await getMaterialTypes(categoryId ? Number(categoryId) : undefined))
})

export const POST = withErrorHandler(async (req: Request) => {
	const data = await validateBody(req, createMaterialTypeSchema)
	return ok(await createMaterialType(data.categoryId, data.name))
})
