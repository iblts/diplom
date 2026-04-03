import { prisma } from '@/shared/prisma/client'

export async function generateReport(batchId: number) {
	const tests = await prisma.test.findMany({
		where: {
			product: {
				batchId,
			},
		},
	})

	const total = tests.length

	const alerts = await prisma.alert.count({
		where: {
			test: {
				product: {
					batchId,
				},
			},
		},
	})

	const summary = {
		totalTests: total,
		violations: alerts,
		successRate: total === 0 ? 0 : ((total - alerts) / total) * 100,
	}

	return prisma.report.create({
		data: {
			batchId,
			summary,
		},
	})
}
