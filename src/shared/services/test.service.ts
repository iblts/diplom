import { prisma } from '@/shared/prisma/client'
import { NotFoundError, ValidationError } from '@/shared/api/errors'
import { validateByNormative } from './test-validation.service'

export async function createTest(data: {
	sampleId: number
	testTypeId: number
	results: {
		parameterId: number
		value: number
	}[]
}) {
	const sample = await prisma.sample.findUnique({
		where: { id: data.sampleId },
	})
	if (!sample) throw new NotFoundError('Sample not found')

	const testType = await prisma.testType.findUnique({
		where: { id: data.testTypeId },
		include: {
			parameters: {
				include: {
					normative: true,
					unit: true,
				},
			},
		},
	})
	if (!testType) throw new NotFoundError('Test type not found')
	if (testType.materialTypeId !== sample.materialTypeId) {
		throw new ValidationError(
			'Выбранный тип испытания не принадлежит типу материала образца'
		)
	}

	const test = await prisma.test.create({
		data: {
			sampleId: data.sampleId,
			testTypeId: data.testTypeId,
		},
	})

	const criticalSeverity = await prisma.alertSeverity.findFirst({
		where: { name: 'КРИТИЧЕСКИЙ' },
	})

	const resultsPayload = data.results.map(result => {
		const parameter = testType.parameters.find(p => p.id === result.parameterId)
		if (!parameter) {
			throw new ValidationError('Параметр не принадлежит выбранному испытанию')
		}
		return {
			result,
			parameter,
			isPassed: validateByNormative(result.value, parameter.normative),
		}
	})

	await prisma.testResult.createMany({
		data: resultsPayload.map(item => ({
			testId: test.id,
			parameterId: item.result.parameterId,
			value: item.result.value,
			isPassed: item.isPassed,
		})),
	})

	if (criticalSeverity) {
		for (const item of resultsPayload.filter(x => !x.isPassed)) {
			const rangeLabel = `${item.parameter.normative?.minValue ?? '-∞'}..${
				item.parameter.normative?.maxValue ?? '+∞'
			}`
			await prisma.alert.create({
				data: {
					testId: test.id,
					severityId: criticalSeverity.id,
					message: `${item.parameter.name}: ${item.result.value} ${item.parameter.unit.symbol} вне нормы (${rangeLabel})`,
				},
			})
		}
	}

	return getTestDetails(test.id)
}

export async function getTestDetails(testId: number) {
	return prisma.test.findUnique({
		where: { id: testId },
		include: {
			sample: {
				include: {
					materialType: {
						include: {
							category: true,
						},
					},
					batch: {
						include: {
							rawMaterial: true,
						},
					},
				},
			},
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
			alerts: {
				include: {
					severity: true,
				},
			},
		},
	})
}
