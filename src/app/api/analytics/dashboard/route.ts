import { ok } from '@/shared/api/response'
import { withErrorHandler } from '@/shared/api/with-error-handler'
import { prisma } from '@/shared/prisma/client'

export const GET = withErrorHandler(async () => {
	const tests = await prisma.test.count()

	const alerts = await prisma.alert.count()

	const batches = await prisma.batch.findMany({
		include: {
			products: {
				include: {
					tests: {
						include: {
							alerts: true,
						},
					},
				},
			},
		},
		orderBy: {
			productionDate: 'asc',
		},
	})

	const successRate = tests === 0 ? 0 : ((tests - alerts) / tests) * 100

	return ok({
		tests,
		alerts,
		successRate,
		batches,
	})
})
