import { prisma } from '@/shared/prisma/client'
import { NotFoundError } from '@/shared/api/errors'

export async function generateReport(batchId: number) {
	const batch = await prisma.batch.findUnique({
		where: { id: batchId },
		include: {
			rawMaterial: true,
		},
	})
	if (!batch) throw new NotFoundError('Batch not found')

	const tests = await prisma.test.findMany({
		where: {
			sample: {
				batchId,
			},
		},
		include: {
			testType: {
				include: {
					gost: true,
				},
			},
			results: {
				include: {
					parameter: {
						include: {
							unit: true,
							normative: true,
						},
					},
				},
			},
		},
	})

	const rows = tests.flatMap(test =>
		test.results.map(result => {
			const min = result.parameter.normative?.minValue ?? null
			const max = result.parameter.normative?.maxValue ?? null
			let deviation: number | null = null
			if (min !== null && result.value < min) deviation = result.value - min
			if (max !== null && result.value > max) deviation = result.value - max
			return {
				parameter: result.parameter.name,
				unit: result.parameter.unit.symbol,
				gost: test.testType.gost.code,
				normative: { min, max },
				actual: result.value,
				deviation,
				isPassed: result.isPassed,
			}
		})
	)

	const total = rows.length
	const violations = rows.filter(row => !row.isPassed).length

	const summary = {
		batchId: batch.id,
		rawMaterial: batch.rawMaterial.name,
		totalParameters: total,
		violations,
		successRate: total === 0 ? 0 : ((total - violations) / total) * 100,
		rows,
	}

	return prisma.report.create({
		data: {
			batchId,
			summary,
		},
	})
}
