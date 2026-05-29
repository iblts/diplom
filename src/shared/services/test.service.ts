import { prisma } from '@/shared/prisma/client'
import { NotFoundError, ValidationError } from '@/shared/api/errors'
import { formatNormative } from '@/shared/lib/normative'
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

	const expectedParameterIds = new Set(testType.parameters.map(item => item.id))
	const actualParameterIds = new Set(data.results.map(item => item.parameterId))
	if (
		actualParameterIds.size !== data.results.length ||
		actualParameterIds.size !== expectedParameterIds.size ||
		data.results.some(item => !expectedParameterIds.has(item.parameterId))
	) {
		throw new ValidationError(
			'Результаты должны содержать все параметры выбранного испытания без дублей'
		)
	}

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

	const testId = await prisma.$transaction(async tx => {
		const test = await tx.test.create({
			data: {
				sampleId: data.sampleId,
				testTypeId: data.testTypeId,
			},
		})

		await tx.testResult.createMany({
			data: resultsPayload.map(item => ({
				testId: test.id,
				parameterId: item.result.parameterId,
				value: item.result.value,
				isPassed: item.isPassed,
			})),
		})

		const failedResults = resultsPayload.filter(item => !item.isPassed)
		if (failedResults.length) {
			const criticalSeverity = await tx.alertSeverity.upsert({
				where: { name: 'CRITICAL' },
				update: {},
				create: { name: 'CRITICAL' },
			})

			await tx.alert.createMany({
				data: failedResults.map(item => ({
					testId: test.id,
					severityId: criticalSeverity.id,
					message: `${item.parameter.name}: ${item.result.value} ${
						item.parameter.unit.symbol
					} вне нормы (${formatNormative(item.parameter.normative)})`,
				})),
			})
		}

		return test.id
	})

	return getTestDetails(testId)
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
